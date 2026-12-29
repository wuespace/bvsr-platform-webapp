import type { Actions, PageServerLoadEvent } from './$types';
import { error, fail } from '@sveltejs/kit';
import { get, post } from '#lib/api.ts';
import { z } from 'zod';

const CREATE_TOKEN_RESPONSE_SCHEMA = z.object({ token: z.string() });
const LIST_TOKENS_RESPONSE_SCHEMA = z.array(
  z.object({
    token_id: z.uuidv7(),
    created_at: z.string(),
    expires_at: z.string(),
  }),
);

export async function load({ cookies }: PageServerLoadEvent) {
  const sid = cookies.get('sid');

  const tokenListResponse = await get(
    '/auth/local/register/tokens/list',
    LIST_TOKENS_RESPONSE_SCHEMA,
    sid,
  );

  if (!tokenListResponse.ok) {
    error(400, tokenListResponse.error.message);
  }

  return { token_list: tokenListResponse.value };
}

export const actions = {
  create_token: async ({ cookies }) => {
    const sid = cookies.get('sid');

    const createTokenResponse = await post(
      '/auth/local/register/tokens/create',
      CREATE_TOKEN_RESPONSE_SCHEMA,
      undefined,
      sid,
    );

    if (!createTokenResponse.ok) {
      return fail(400, {
        create_error: true,
        message: createTokenResponse.error.message,
      });
    }

    return { create_success: true, token: createTokenResponse.value.token };
  },
  delete_token: async ({ cookies, request }) => {
    const sid = cookies.get('sid');

    const data = await request.formData();
    const token_id = data.get('token_id');

    if (!token_id) {
      return fail(400, { delete_error: true, message: 'Missing form field' });
    }

    const body = JSON.stringify({ token_id });

    const deleteTokenResponse = await post(
      '/auth/local/register/tokens/delete',
      z.null(),
      body,
      sid,
    );

    if (!deleteTokenResponse.ok) {
      return fail(400, {
        delete_error: true,
        message: deleteTokenResponse.error.message,
      });
    }

    return { delete_success: true };
  },
} satisfies Actions;
