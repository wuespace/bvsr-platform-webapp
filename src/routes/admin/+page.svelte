<script lang="ts">
  import { enhance } from '$app/forms';
  import { APP_URL } from '#lib/config.ts';

  import type { PageProps } from './$types';
  let { data, form }: PageProps = $props();
</script>

<div class="content-div">
  <form method="POST" action="?/create_token" use:enhance>
    <button>Create Token</button>
    {#if form?.create_error}<p class="error">
        Error while trying to create a token: {form.message}
      </p>{/if}
    {#if form?.create_success}
      <p class="success">
        <strong>New Token:</strong>
        {form.token}
      </p>
      <p class="success">
        <strong>Registration URL:</strong>
        {APP_URL}/auth/register?token={form.token}
      </p>
    {/if}
  </form>

  <form method="POST" action="?/delete_token" use:enhance>
    {#each data.token_list as token}
      <label>
        <mark>ID:</mark>{token.token_id}
        <mark>Created at:</mark>{token.created_at}
        <mark>Expires at:</mark>{token.expires_at}
        <button name="token_id" value={token.token_id}>Delete</button>
      </label>
      <br />
    {/each}

    {#if form?.delete_error}<p class="error">
        Error while trying to delete a token: {form.message}
      </p>{/if}
    {#if form?.delete_success}<p class="success">
        Succesfully deleted token
      </p>{/if}
  </form>
</div>

<style>
  form {
    display: flex;
    flex-direction: column;
    gap: 1rem;
    max-width: 24rem;
    margin: 2rem auto;
    padding: 1.5rem;
    background-color: var(--color-surface);
    border-radius: 0.5rem;
    font-family: var(--font-body);
  }

  /* spacing is handled by the flex gap */
  form br {
    display: none;
  }

  label {
    display: flex;
    flex-direction: column;
    gap: 0.4rem;
    color: var(--color-text);
    font-size: 110%;
  }
  button {
    font-family: var(--font-heading);
    font-weight: 600;
    font-size: 110%;
    letter-spacing: 0.03em;
    color: var(--color-bg);
    background-color: var(--color-accent);
    border: 2px solid var(--color-accent);
    border-radius: 0.3rem;
    padding: 0.6rem 1.2rem;
    cursor: pointer;
    transition:
      background-color 0.2s ease,
      color 0.2s ease;
  }
  button:hover {
    background-color: transparent;
    color: var(--color-accent);
  }
  button:focus-visible {
    outline: 2px solid var(--color-link-accent);
    outline-offset: 2px;
  }

  .error {
    margin: 0;
    font-size: 100%;
    color: var(--color-error);
  }

  .success {
    margin: 0;
    font-size: 100%;
    color: var(--color-success);
  }
</style>
