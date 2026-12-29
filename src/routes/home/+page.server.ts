import { get } from '#lib/api.ts';
import { error } from '@sveltejs/kit';
import type { PageServerLoadEvent } from './$types';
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
    error(400, profileResponse.error.message);
  }

  return { profile: profileResponse.value, is_admin: adminResponse.ok };
}
