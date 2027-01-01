<script lang="ts">
  import logo from '#lib/assets/logos/bvsr27.svg';
  import wuespaceLogo from '#lib/assets/logos/wuespace-favicon.svg';
</script>

<main>
  <section class="hero">
    <img src={logo} class="logo" alt="" />
    <h1>BVSR Conference</h1>
    <p class="date">Würzburg · 6–9 May 2027</p>
    <p class="tagline">
      Student spaceflight groups from across Germany, together in Würzburg.
    </p>

    <div class="actions">
      <a class="button primary" href="/auth/login">Sign in</a>
      <a class="button secondary" href="https://countdown.bvsr27.dev">
        View the countdown
      </a>
    </div>
  </section>

  <section class="about">
    <article>
      <h2>The conference</h2>
      <p>
        The BVSR’27 conference takes place from 6 to 9 May 2027 in Würzburg and
        is hosted by WüSpace e. V.
      </p>
    </article>
    <article>
      <h2>The BVSR</h2>
      <p>
        The Bundesverband studentischer Raumfahrt is the umbrella organisation
        of student spaceflight clubs in Germany. It supports space education,
        brings its members together and speaks for them in industry and politics.
      </p>
      <p><a href="https://bvsr.space">More about the BVSR</a></p>
    </article>
  </section>

  <footer>
    <img src={wuespaceLogo} alt="" />
    <p>Hosted by <strong>WüSpace e. V.</strong></p>
  </footer>
</main>

<style>
  main {
    --color-link: var(--color-link-accent);
    --color-soft: color-mix(in srgb, var(--color-text) 75%, transparent);

    box-sizing: border-box;
    min-height: 100vh;
    min-height: 100dvh;
    width: min(56rem, 100% - 2rem);
    margin: 0 auto;
    padding: 3rem 0 2rem;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
  }

  p {
    margin: 0;
  }

  .hero {
    display: flex;
    flex-direction: column;
    align-items: center;
    width: 100%;
    text-align: center;
  }

  /* The artwork only fills part of its square canvas, so the empty space
     above and below it is cropped away. */
  .logo {
    width: min(22rem, 85%);
    aspect-ratio: 480 / 310;
    object-fit: cover;
    object-position: 50% 78%;
  }

  h1 {
    margin: 0.75rem 0 0;
    font-size: clamp(2.1rem, 8vw, 3.5rem);
    font-weight: 600;
    line-height: 1.1;
  }

  .date {
    margin-top: 0.75rem;
    font-family: var(--font-heading);
    font-weight: 600;
    font-size: 1.25rem;
    letter-spacing: 0.04em;
    text-transform: uppercase;
    color: var(--color-accent);
  }

  .tagline {
    margin-top: 1rem;
    font-size: 1.1rem;
    line-height: 1.5;
    color: var(--color-soft);
  }

  .actions {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(14rem, 1fr));
    gap: 1rem;
    width: min(34rem, 100%);
    margin-top: 2rem;
  }

  .button {
    padding: 0.9rem 1.2rem;
    font-family: var(--font-heading);
    font-weight: 600;
    font-size: 1.15rem;
    line-height: 1.25;
    background-image: none;
    border: 2px solid var(--button-color);
    border-radius: 0.6rem;
    transition:
      background-color 0.2s ease,
      color 0.2s ease;
  }

  .primary {
    --button-color: var(--color-accent);
  }

  .secondary {
    --button-color: var(--color-link-accent);
  }

  .primary,
  .secondary:hover {
    color: var(--color-bg);
    background-color: var(--button-color);
  }

  .secondary,
  .primary:hover {
    color: var(--button-color);
    background-color: transparent;
  }

  .button:focus-visible {
    outline: 2px solid var(--color-text);
    outline-offset: 2px;
  }

  .about {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(min(18rem, 100%), 1fr));
    gap: 1rem;
    width: 100%;
    margin-top: 3.5rem;
  }

  article {
    padding: 1.4rem;
    background-color: color-mix(
      in srgb,
      var(--color-surface) 25%,
      transparent
    );
    border: 1px solid var(--color-surface);
    border-radius: 0.9rem;
  }

  h2 {
    margin: 0;
    font-size: 1.3rem;
    font-weight: 600;
  }

  article p {
    margin-top: 0.6rem;
    font-size: 0.95rem;
    line-height: 1.5;
    color: var(--color-soft);
  }

  footer {
    display: flex;
    align-items: center;
    gap: 0.6rem;
    margin-top: 2.5rem;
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
</style>
