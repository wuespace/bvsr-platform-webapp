<script lang="ts">
  import logo from '#lib/assets/logos/bvsr27.svg';
  import wuespaceLogo from '#lib/assets/logos/wuespace-favicon.svg';
  import type { LayoutProps } from './$types';

  let { children }: LayoutProps = $props();
</script>

<main class="auth">
  <img src={logo} class="logo" alt="" />

  {@render children()}

  <footer>
    <img src={wuespaceLogo} alt="" />
    <p>Hosted by <strong>WüSpace e. V.</strong></p>
  </footer>
</main>

<style>
  main {
    --color-link: var(--color-link-accent);
    --color-soft: color-mix(in srgb, var(--color-text) 75%, transparent);
    --color-muted: color-mix(in srgb, var(--color-text) 55%, transparent);

    box-sizing: border-box;
    min-height: 100vh;
    min-height: 100dvh;
    width: min(26rem, 100% - 2rem);
    margin: 0 auto;
    padding: 2rem 0;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
  }

  /* The artwork only fills part of its square canvas, so the empty space
     above and below it is cropped away. */
  .logo {
    width: 15rem;
    aspect-ratio: 480 / 310;
    object-fit: cover;
    object-position: 50% 78%;
  }

  footer {
    display: flex;
    align-items: center;
    gap: 0.6rem;
    margin-top: 1.5rem;
  }

  footer img {
    width: 2.25rem;
    height: 2.25rem;
  }

  footer p {
    font-size: 0.75rem;
    line-height: 1.4;
    color: var(--color-soft);
  }

  footer strong {
    display: block;
    font-family: var(--font-heading);
    font-weight: 600;
    font-size: 0.85rem;
    color: var(--color-text);
  }

  /* Shared building blocks for the pages rendered inside this layout */
  :global {
    .auth p {
      margin: 0;
    }

    .auth .card {
      box-sizing: border-box;
      width: 100%;
      margin-top: 1.25rem;
      padding: 1.4rem;
      background-color: color-mix(
        in srgb,
        var(--color-surface) 25%,
        transparent
      );
      border: 1px solid var(--color-surface);
      border-radius: 0.9rem;
    }

    .auth h1 {
      margin: 0;
      font-size: 1.5rem;
      font-weight: 600;
      line-height: 1.2;
    }

    .auth .intro {
      margin: 0.5rem 0 1.5rem;
      font-size: 0.85rem;
      line-height: 1.45;
      color: var(--color-soft);
    }

    .auth form {
      display: flex;
      flex-direction: column;
      gap: 1rem;
    }

    .auth label {
      display: flex;
      flex-direction: column;
      gap: 0.45rem;
      font-family: var(--font-body);
      font-size: 0.85rem;
      color: var(--color-soft);
    }

    .auth input {
      box-sizing: border-box;
      width: 100%;
      padding: 0.75rem 0.8rem;
      font: inherit;
      font-size: 1rem;
      color: var(--color-text);
      background-color: color-mix(
        in srgb,
        var(--color-surface) 50%,
        transparent
      );
      border: 1px solid color-mix(in srgb, var(--color-text) 40%, transparent);
      border-radius: 0.6rem;
      transition: border-color 0.2s ease;
    }

    .auth input::placeholder {
      color: color-mix(in srgb, var(--color-text) 65%, transparent);
      opacity: 1;
    }

    .auth input:focus {
      outline: none;
      border-color: var(--color-link-accent);
    }

    .auth .button {
      box-sizing: border-box;
      display: block;
      width: 100%;
      padding: 0.7rem 1.2rem;
      font-family: var(--font-heading);
      font-weight: 600;
      font-size: 1rem;
      line-height: 1.25;
      text-align: center;
      background-image: none;
      border: 2px solid var(--button-color);
      border-radius: 0.6rem;
      cursor: pointer;
      transition:
        background-color 0.2s ease,
        color 0.2s ease;
    }

    .auth .primary {
      --button-color: var(--color-accent);
    }

    .auth .secondary {
      --button-color: var(--color-link-accent);
    }

    .auth .primary,
    .auth .secondary:hover {
      color: var(--color-bg);
      background-color: var(--button-color);
    }

    .auth .secondary,
    .auth .primary:hover {
      color: var(--button-color);
      background-color: transparent;
    }

    .auth .button:focus-visible {
      outline: 2px solid var(--color-text);
      outline-offset: 2px;
    }

    .auth .error {
      font-size: 0.9rem;
      color: var(--color-error);
    }
  }
</style>
