<script lang="ts">
  import type { PageProps } from './$types';
  let { data }: PageProps = $props();
</script>

<div class="content-div">
  <h1>Hello {data.profile.name}</h1>

  <p>
    Your username is {data.profile.username}
  </p>
  <p>
    Your email is {data.profile.email}
  </p>

  {#if data.is_admin}
    <a href="/admin" class="button">Admin Panel</a>
  {/if}
</div>

<style>
  .button {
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
  .button:hover {
    background-color: transparent;
    color: var(--color-accent);
  }
</style>
