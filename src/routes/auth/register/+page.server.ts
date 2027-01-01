import type { Actions, PageServerLoadEvent } from './$types';
import { fail, redirect } from '@sveltejs/kit';
import { post } from '#lib/api.ts';
import { z } from 'zod';

export async function load({ url }: PageServerLoadEvent) {
  const token = url.searchParams.get('token');
  return { token };
}

export const actions = {
  register: async ({ request }) => {
    const data = await request.formData();
    const token = data.get('token');
    const email = data.get('email');
    const username = data.get('username');
    const password = data.get('password');

    if (!token || !email || !password || !username) {
      return fail(400, { error: true, message: 'Missing form field' });
    }

    const body = JSON.stringify({ token, email, username, password });

    const registerResponse = await post('/auth/local/register', z.null(), body);

    if (!registerResponse.ok) {
      return fail(400, {
        error: true,
        message: registerResponse.error.message,
      });
    }

    redirect(303, '/auth/external');
  },
} satisfies Actions;
