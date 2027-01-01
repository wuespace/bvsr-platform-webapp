<script lang="ts">
  import { enhance } from '$app/forms';

  import type { PageProps } from './$types';
  let { data, form }: PageProps = $props();
</script>

<div class="card">
  {#if data.token}
    <h1>Register for external account</h1>
    <p class="intro">Register for an external BVSR conference account here</p>

    <form method="POST" action="?/register" use:enhance>
      <input type="hidden" name="token" value={data.token} />
      <label>
        Email
        <input name="email" type="email" />
      </label>
      <label>
        Username
        <input name="username" type="username" />
      </label>
      <label>
        Password
        <input name="password" type="password" />
      </label>
      <button class="button primary">Register</button>
      {#if form?.error}<p class="error" role="alert">
          Error while trying to Register you: {form.message}
        </p>{/if}
    </form>
  {:else}
    <p class="error">Missing registration token</p>
  {/if}
</div>
