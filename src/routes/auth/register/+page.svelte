<script lang="ts">
  import { enhance } from '$app/forms';

  import type { PageProps } from './$types';
  let { data, form }: PageProps = $props();
</script>

<div class="content-div">
  <form method="POST" action="?/register" use:enhance>
    <input type="hidden" name="token" value={data.token} />
    <label>
      Email
      <input name="email" type="email" />
    </label>
    <br />
    <label>
      Username
      <input name="username" type="username" />
    </label>
    <br />
    <label>
      Password
      <input name="password" type="password" />
    </label>
    <br />
    <button>Register</button>
    {#if form?.error}<p class="error">
        Error while trying to Register you: {form.message}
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

  input {
    font: inherit;
    font-size: 100%;
    color: var(--color-text);
    background-color: var(--color-bg);
    border: 1px solid var(--color-surface);
    border-radius: 0.3rem;
    padding: 0.6rem 0.75rem;
    transition: border-color 0.2s ease;
  }
  input:focus {
    outline: none;
    border-color: var(--color-link-accent);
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
</style>
