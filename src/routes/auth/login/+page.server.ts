import type { Actions } from './$types';
import { fail, redirect } from '@sveltejs/kit';
import { post } from '#lib/api.ts';
import { z } from 'zod';
import { createSession } from '#lib/sessions.ts';
import { APP_URL } from '#lib/config.ts';

const OIDC_RESPONSE_SCHEMA = z.object({ auth_url: z.url(), txn: z.string() });

const LOCAL_RESPONSE_SCHEMA = z.object({ token: z.string() });

export const actions = {
  login_oidc: async ({ cookies }) => {
    const body = JSON.stringify({
      redirect_url: `${APP_URL}/auth/oidc-callback`,
    });

    const oidcLoginResponse = await post(
      '/auth/oidc/login',
      OIDC_RESPONSE_SCHEMA,
      body,
    );

    if (!oidcLoginResponse.ok) {
      return fail(400, {
        oidc_error: true,
        message: oidcLoginResponse.error.message,
      });
    }

    cookies.set('txn', oidcLoginResponse.value.txn);

    redirect(303, oidcLoginResponse.value.auth_url, { external: true });
  },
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
      LOCAL_RESPONSE_SCHEMA,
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
