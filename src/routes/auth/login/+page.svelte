<script lang="ts">
  import { enhance } from '$app/forms';

  import type { PageProps } from './$types';
  let { form }: PageProps = $props();
</script>

<header>
  <h1>BVSR Conference</h1>
  <p class="date">Würzburg · 6–9 May</p>
  <p class="tagline">Your ticket, schedule and live updates.</p>
</header>

<div class="card">
  <form method="POST" action="?/login_oidc" use:enhance>
    <button class="button primary">Sign in with BVSR</button>
    {#if form?.oidc_error}<p class="error" role="alert">
        Error while trying to log in: {form.message}
      </p>{/if}
  </form>
  <p class="hint">For members of BVSR clubs · single sign-on</p>

  <p class="divider">or</p>

  <a class="button secondary" href="/auth/external">External login</a>
  <p class="hint">For speakers, sponsors and invited guests</p>
</div>

<a class="explore" href="/">Explore without signing in</a>

<style>
  header {
    margin: 0.5rem 0 1.25rem;
    text-align: center;
  }

  header h1 {
    font-size: 2rem;
  }

  header .date {
    margin-top: 0.4rem;
    font-family: var(--font-heading);
    font-weight: 600;
    font-size: 1rem;
    letter-spacing: 0.04em;
    text-transform: uppercase;
    color: var(--color-accent);
  }

  header .tagline {
    margin-top: 0.75rem;
    font-size: 0.95rem;
    color: var(--color-soft);
  }

  .card {
    text-align: center;
  }

  .card .hint {
    margin-top: 0.6rem;
    font-size: 0.8rem;
    color: var(--color-muted);
  }

  .card .divider {
    display: flex;
    align-items: center;
    gap: 0.75rem;
    margin: 1.1rem 0;
    font-size: 0.85rem;
    color: var(--color-muted);
  }

  .divider::before,
  .divider::after {
    content: '';
    flex: 1;
    height: 1px;
    background-color: var(--color-surface);
  }

  .explore {
    margin: 1.5rem 0 0.5rem;
    font-size: 0.85rem;
  }
</style>
