import { get, post } from '#lib/api.ts';
import { error, fail, redirect } from '@sveltejs/kit';
import type { PageServerLoadEvent, Actions } from './$types';
import { z } from 'zod';

const INFO_RESPONSE_SCHEMA = z.object({
  username: z.string(),
  email: z.email(),
  name: z.string().nullable(),
});

export async function load({ cookies }: PageServerLoadEvent) {
  const sid = cookies.get('sid');

  const profileResponse = await get('/profile/info', INFO_RESPONSE_SCHEMA, sid);
  const adminResponse = await get('/profile/admin', z.null(), sid);

  if (!profileResponse.ok) {
    error(profileResponse.status, profileResponse.error);
  }

  return { profile: profileResponse.value, is_admin: adminResponse.ok };
}

export const actions = {
  logout: async ({ cookies }) => {
    const sid = cookies.get('sid');

    const logoutResponse = await post('/auth/logout', z.null(), undefined, sid);

    if (!logoutResponse.ok) {
      return fail(400, {
        error: true,
        message: logoutResponse.error,
      });
    }

    redirect(303, '/');
  },
} satisfies Actions;
