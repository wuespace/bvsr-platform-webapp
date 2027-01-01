<script lang="ts">
  import { enhance } from '$app/forms';

  import type { PageProps } from './$types';
  let { form }: PageProps = $props();
</script>

<div class="card">
  <a class="back" href="/auth/login">
    <svg viewBox="0 0 8 14" aria-hidden="true">
      <path d="M7 1 1 7l6 6" />
    </svg>
    Back to sign-in
  </a>

  <h1>External login</h1>
  <p class="intro">
    For speakers, sponsors and invited guests. Use the email address from your
    invitation.
  </p>

  <form method="POST" action="?/login_local" use:enhance>
    <label>
      Email
      <input name="email" type="email" placeholder="you@example.org" />
    </label>
    <label>
      Password
      <input name="password" type="password" placeholder="Your password" />
    </label>
    <a class="forgot" href="/auth/forgot">Forgot password?</a>
    <button class="button primary">Sign in</button>
    {#if form?.local_error}<p class="error" role="alert">
        Error while trying to log in: {form.message}
      </p>{/if}
  </form>
</div>

<p class="member">
  Member of a BVSR club? <a href="/auth/login">Sign in with BVSR</a>
</p>

<style>
  .back {
    display: inline-flex;
    align-items: center;
    gap: 0.6rem;
    margin: 0 0 1rem 0.3rem;
    font-size: 0.85rem;
  }

  .back svg {
    width: 0.45rem;
    fill: none;
    stroke: var(--color-soft);
    stroke-width: 1.6;
    stroke-linecap: round;
    stroke-linejoin: round;
  }

  .forgot {
    align-self: flex-end;
    margin-top: -0.4rem;
    font-size: 0.85rem;
  }

  p.member {
    margin-top: 1.5rem;
    font-size: 0.85rem;
    text-align: center;
    color: var(--color-soft);
  }
</style>
