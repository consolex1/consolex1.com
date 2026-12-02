import type { Metadata } from 'next';
import { withSocial } from '@/lib/social';
import Link from 'next/link';

export const metadata: Metadata = withSocial('/en/pterodactyl-hosting', {
  alternates: {
    canonical: 'https://consolex1.com/en/pterodactyl-hosting',
    languages: {
      fr: 'https://consolex1.com/hebergement-pterodactyl',
      en: 'https://consolex1.com/en/pterodactyl-hosting',
    },
  },
  title: 'Pterodactyl Hosting | consolex1',
  description:
    'Learn how to use Pterodactyl with consolex1 to manage your apps, Discord bots and web services with ease.',
  keywords: [
    'pterodactyl hosting',
    'hosting pterodactyl',
    'pterodactyl france',
    'pterodactyl panel',
    'panel hosting',
    'discord bot hosting',
    'node.js hosting',
    'python hosting',
    'consolex1',
  ],
} as Metadata);

const benefits = [
  {
    title: 'Pterodactyl panel',
    description:
      'At consolex1, the panel manages files, SFTP access and the live console, and lets you restart services.',
  },
  {
    title: 'Node.js Universal Egg',
    description:
      'Developed by consolex1, this Egg offers multiple Node.js generations and detects npm, pnpm or Yarn from the project.',
  },
  {
    title: 'Python Universal Egg',
    description:
      'consolex1’s Python Egg creates a .venv environment and installs dependencies with uv from supported project files.',
  },
];

export default function EnHebergementPterodactylPage() {
  return (
    <>
      <section className="my-[clamp(3rem,7vw,5rem)] mt-8! sm:mt-10! [.hero~main_&]:mt-2! **:data-[reveal=header]:animate-rise [.hero~main_&_h1]:text-[clamp(1.35rem,2.4vw,1.85rem)] [.hero~main_&_h1]:max-w-[34ch]" data-intro>
        <div className="mb-8 max-w-176 sm:mb-10 [&_h1]:text-[clamp(1.9rem,5.2vw,3.1rem)] [&_h1]:leading-[1.08] [&_h1]:tracking-[-.03em] [&_h2]:text-[clamp(1.5rem,3.4vw,2.1rem)] [&_p]:mt-4 [&_p]:mb-0 [&_p]:max-w-160 [&_p]:text-base [&_p]:leading-[1.7] [&_p]:text-soft sm:[&_p]:text-[1.05rem] **:data-cta:mt-2" data-reveal="header">
          <span className="mb-4 inline-flex items-center gap-2 font-mono text-[.72rem] font-medium uppercase tracking-[.08em] text-mute before:size-[.4rem] before:bg-accent">Pterodactyl • consolex1</span>
          <h1>Hosting with Pterodactyl</h1>
          <p className="mt-4 mb-0 max-w-160 text-base leading-[1.7] text-soft sm:text-[1.05rem]">
            consolex1 offers a hosting environment for web projects, Discord bots and Node.js/Python applications, with simple service management through Pterodactyl.
          </p>
        </div>
      </section>

      <section className="my-[clamp(3rem,7vw,5rem)]">
        <div className="mb-8 max-w-176 sm:mb-10 [&_h1]:text-[clamp(1.9rem,5.2vw,3.1rem)] [&_h1]:leading-[1.08] [&_h1]:tracking-[-.03em] [&_h2]:text-[clamp(1.5rem,3.4vw,2.1rem)] [&_p]:mt-4 [&_p]:mb-0 [&_p]:max-w-160 [&_p]:text-base [&_p]:leading-[1.7] [&_p]:text-soft sm:[&_p]:text-[1.05rem] **:data-cta:mt-2" data-reveal="header">
          <h2>How consolex1 uses Pterodactyl</h2>
        </div>
        <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,17rem),1fr))] gap-3 sm:gap-4">
          {benefits.map((item) => (
            <article key={item.title} className="relative block rounded-xl border border-line bg-panel p-5 text-soft no-underline transition-[border-color,background-color] duration-200 hover:border-line-strong hover:bg-panel-hover sm:p-6 [&_h2]:mb-2 [&_h2]:text-[1.1rem] [&_h3]:mb-2 [&_h3]:text-[1.1rem] [&_p]:m-0 [&_p]:text-[.95rem] [&_p]:leading-[1.6] [&_p]:text-mute [a&]:pr-12 [a&]:after:absolute [a&]:after:top-5 [a&]:after:right-5 [a&]:after:text-mute [a&]:after:content-['→'] [a&]:after:transition-[translate,color] [a&]:after:duration-200 [a&]:hover:after:translate-x-1 [a&]:hover:after:text-accent" data-reveal>
              <h2>{item.title}</h2>
              <p>{item.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="my-[clamp(3rem,7vw,5rem)]">
        <div className="mb-8 max-w-176 sm:mb-10 [&_h2]:text-[clamp(1.5rem,3.4vw,2.1rem)] [&_p]:mt-4 [&_p]:mb-0 [&_p]:max-w-160 [&_p]:text-base [&_p]:leading-[1.7] [&_p]:text-soft sm:[&_p]:text-[1.05rem]" data-reveal="header">
          <h2>Eggs and images available on GitHub</h2>
          <p>
            A Pterodactyl Egg groups startup configuration, variables and associated container images for an environment. consolex1 publishes its Node.js and Python Egg repositories and their images on GitHub Container Registry. The repositories are public to inspect, report bugs and contribute to.
          </p>
        </div>
        <div className="flex flex-wrap gap-x-6 gap-y-2 text-[.95rem]">
          <Link className="underline underline-offset-4 hover:text-ink" href="/en/nodejs-hosting">Node.js environment details</Link>
          <Link className="underline underline-offset-4 hover:text-ink" href="/en/python-hosting">Python environment details</Link>
          <a className="underline underline-offset-4 hover:text-ink" href="https://github.com/consolex1/pterodactyl-egg-nodejs" target="_blank" rel="noopener noreferrer">Node.js Egg on GitHub</a>
          <a className="underline underline-offset-4 hover:text-ink" href="https://github.com/consolex1/pterodactyl-egg-python" target="_blank" rel="noopener noreferrer">Python Egg on GitHub</a>
          <a className="underline underline-offset-4 hover:text-ink" href="https://github.com/consolex1/pterodactyl-egg-nodejs/pkgs/container/pterodactyl-egg-nodejs" target="_blank" rel="noopener noreferrer">Node.js images on GHCR</a>
          <a className="underline underline-offset-4 hover:text-ink" href="https://github.com/orgs/consolex1/packages/container/package/pterodactyl-egg-python" target="_blank" rel="noopener noreferrer">Python images on GHCR</a>
        </div>
      </section>

      <section className="relative mt-[clamp(3rem,7vw,5rem)] flex flex-col items-start justify-between gap-6 rounded-2xl border border-line-strong border-l-[3px] border-l-accent bg-panel p-6 sm:flex-row sm:items-center sm:p-10 [&_h2]:text-[clamp(1.5rem,3.4vw,2.1rem)] [&_p]:mt-3 [&_p]:mb-0 [&_p]:max-w-136 [&_p]:text-soft" data-reveal>
        <div>
          <h2>Ready to manage services more simply?</h2>
          <p>consolex1 can be a practical starting point for hosting web projects, Discord bots and various applications.</p>
        </div>
        <Link className="group/btn relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-lg border border-transparent font-semibold no-underline cursor-pointer transition-[translate,box-shadow,background-color,background-size,border-color,color] duration-200 ease-soft active:translate-x-0 active:translate-y-0 active:shadow-none min-h-11 px-5 py-2.5 text-[.95rem] bg-brand text-on-brand hover:-translate-x-px hover:-translate-y-px hover:shadow-[3px_3px_0_0_var(--c-accent)] after:content-['→'] after:-ml-2 after:w-0 after:overflow-hidden after:opacity-0 after:transition-[width,margin,opacity] after:duration-200 hover:after:ml-0 hover:after:w-4 hover:after:opacity-100" data-cta href="/en/pricing">
          View plans
        </Link>
      </section>
    </>
  );
}