import type { Actions } from './$types';
import { fail, redirect } from '@sveltejs/kit';
import { post } from '#lib/api.ts';
import { z } from 'zod';
import { APP_URL } from '#lib/config.ts';

const RESPONSE_SCHEMA = z.object({ auth_url: z.url(), txn: z.string() });

export const actions = {
  login_oidc: async ({ cookies }) => {
    const body = JSON.stringify({
      redirect_url: `${APP_URL}/auth/oidc-callback`,
    });

    const oidcLoginResponse = await post(
      '/auth/oidc/login',
      RESPONSE_SCHEMA,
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
} satisfies Actions;
