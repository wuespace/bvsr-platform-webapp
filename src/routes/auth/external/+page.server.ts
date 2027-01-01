import type { Actions } from './$types';
import { fail, redirect } from '@sveltejs/kit';
import { post } from '#lib/api.ts';
import { z } from 'zod';
import { createSession } from '#lib/sessions.ts';

const RESPONSE_SCHEMA = z.object({ token: z.string() });

export const actions = {
  login_local: async ({ cookies, request }) => {
    const data = await request.formData();
    const email = data.get('email');
    const password = data.get('password');

    if (!email || !password) {
      return fail(400, { local_error: true, message: 'Missing form field' });
    }

    const body = JSON.stringify({ email, password });

    const localLoginResponse = await post(
      '/auth/local/login',
      RESPONSE_SCHEMA,
      body,
    );

    if (!localLoginResponse.ok) {
      return fail(400, {
        local_error: true,
        message: localLoginResponse.error.message,
      });
    }

    // Create new session
    const id = createSession(localLoginResponse.value.token);
    cookies.set('sid', id);

    redirect(303, '/home');
  },
} satisfies Actions;
