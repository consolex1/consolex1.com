import type { Metadata } from 'next';
import { withSocial } from '@/lib/social';
import Link from 'next/link';

export const metadata: Metadata = withSocial('/hebergement-pterodactyl', {
  alternates: {
    canonical: 'https://consolex1.com/hebergement-pterodactyl',
    languages: {
      fr: 'https://consolex1.com/hebergement-pterodactyl',
      en: 'https://consolex1.com/en/pterodactyl-hosting',
    },
  },
  title: 'Hébergement Pterodactyl | consolex1',
  description:
    'Découvrez comment utiliser Pterodactyl avec consolex1 pour gérer vos apps, bots Discord et services web en toute simplicité.',
  keywords: [
    'hébergement pterodactyl',
    'pterodactyl hosting',
    'pterodactyl france',
    'panel pterodactyl',
    'hébergement panel pterodactyl',
    'hosting pterodactyl',
    'discord bot hosting',
    'consolex1',
  ],
} as Metadata);

const benefits = [
  {
    title: 'Panel Pterodactyl',
    description:
      'Sur consolex1, le panel sert à gérer les fichiers, accéder au SFTP et à la console en direct, puis redémarrer les services.',
  },
  {
    title: 'Egg Node.js Universal',
    description:
      'Développé par consolex1, cet Egg expose plusieurs générations de Node.js et détecte npm, pnpm ou Yarn selon le projet.',
  },
  {
    title: 'Egg Python Universal',
    description:
      'L’Egg Python de consolex1 crée un environnement .venv et installe les dépendances avec uv à partir des fichiers pris en charge.',
  },
];

export default function HebergementPterodactylPage() {
  return (
    <>
      <section className="my-[clamp(3rem,7vw,5rem)] mt-8! sm:mt-10! [.hero~main_&]:mt-2! **:data-[reveal=header]:animate-rise [.hero~main_&_h1]:text-[clamp(1.35rem,2.4vw,1.85rem)] [.hero~main_&_h1]:max-w-[34ch]" data-intro>
        <div className="mb-8 max-w-176 sm:mb-10 [&_h1]:text-[clamp(1.9rem,5.2vw,3.1rem)] [&_h1]:leading-[1.08] [&_h1]:tracking-[-.03em] [&_h2]:text-[clamp(1.5rem,3.4vw,2.1rem)] [&_p]:mt-4 [&_p]:mb-0 [&_p]:max-w-160 [&_p]:text-base [&_p]:leading-[1.7] [&_p]:text-soft sm:[&_p]:text-[1.05rem] **:data-cta:mt-2" data-reveal="header">
          <span className="mb-4 inline-flex items-center gap-2 font-mono text-[.72rem] font-medium uppercase tracking-[.08em] text-mute before:size-[.4rem] before:bg-accent">Pterodactyl • consolex1</span>
          <h1>Hébergement avec Pterodactyl</h1>
          <p className="mt-4 mb-0 max-w-160 text-base leading-[1.7] text-soft sm:text-[1.05rem]">
            consolex1 propose un environnement d’hébergement pensé pour des projets web, bots Discord et applications Node.js/Python, avec une gestion simplifiée via Pterodactyl.
          </p>
        </div>
      </section>

      <section className="my-[clamp(3rem,7vw,5rem)]">
        <div className="mb-8 max-w-176 sm:mb-10 [&_h1]:text-[clamp(1.9rem,5.2vw,3.1rem)] [&_h1]:leading-[1.08] [&_h1]:tracking-[-.03em] [&_h2]:text-[clamp(1.5rem,3.4vw,2.1rem)] [&_p]:mt-4 [&_p]:mb-0 [&_p]:max-w-160 [&_p]:text-base [&_p]:leading-[1.7] [&_p]:text-soft sm:[&_p]:text-[1.05rem] **:data-cta:mt-2" data-reveal="header">
          <h2>Comment consolex1 utilise Pterodactyl</h2>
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
          <h2>Eggs et images consultables sur GitHub</h2>
          <p>
            Un Egg Pterodactyl rassemble la configuration de démarrage, les variables et les images de conteneur associées à un environnement. consolex1 publie les dépôts de ses Eggs Node.js et Python ainsi que leurs images sur GitHub Container Registry. Les dépôts sont ouverts à la consultation, au signalement de bugs et aux contributions.
          </p>
        </div>
        <div className="flex flex-wrap gap-x-6 gap-y-2 text-[.95rem]">
          <Link className="underline underline-offset-4 hover:text-ink" href="/hebergement-nodejs">Détails de l’environnement Node.js</Link>
          <Link className="underline underline-offset-4 hover:text-ink" href="/hebergement-python">Détails de l’environnement Python</Link>
          <a className="underline underline-offset-4 hover:text-ink" href="https://github.com/consolex1/pterodactyl-egg-nodejs" target="_blank" rel="noopener noreferrer">Egg Node.js sur GitHub</a>
          <a className="underline underline-offset-4 hover:text-ink" href="https://github.com/consolex1/pterodactyl-egg-python" target="_blank" rel="noopener noreferrer">Egg Python sur GitHub</a>
          <a className="underline underline-offset-4 hover:text-ink" href="https://github.com/consolex1/pterodactyl-egg-nodejs/pkgs/container/pterodactyl-egg-nodejs" target="_blank" rel="noopener noreferrer">Images Node.js sur GHCR</a>
          <a className="underline underline-offset-4 hover:text-ink" href="https://github.com/orgs/consolex1/packages/container/package/pterodactyl-egg-python" target="_blank" rel="noopener noreferrer">Images Python sur GHCR</a>
        </div>
      </section>

      <section className="relative mt-[clamp(3rem,7vw,5rem)] flex flex-col items-start justify-between gap-6 rounded-2xl border border-line-strong border-l-[3px] border-l-accent bg-panel p-6 sm:flex-row sm:items-center sm:p-10 [&_h2]:text-[clamp(1.5rem,3.4vw,2.1rem)] [&_p]:mt-3 [&_p]:mb-0 [&_p]:max-w-136 [&_p]:text-soft" data-reveal>
        <div>
          <h2>Prêt à gérer vos services plus simplement ?</h2>
          <p>consolex1 peut être un point d’entrée pratique pour héberger des projets web, bots Discord et applications diverses.</p>
        </div>
        <Link className="group/btn relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-lg border border-transparent font-semibold no-underline cursor-pointer transition-[translate,box-shadow,background-color,background-size,border-color,color] duration-200 ease-soft active:translate-x-0 active:translate-y-0 active:shadow-none min-h-11 px-5 py-2.5 text-[.95rem] bg-brand text-on-brand hover:-translate-x-px hover:-translate-y-px hover:shadow-[3px_3px_0_0_var(--c-accent)] after:content-['→'] after:-ml-2 after:w-0 after:overflow-hidden after:opacity-0 after:transition-[width,margin,opacity] after:duration-200 hover:after:ml-0 hover:after:w-4 hover:after:opacity-100" data-cta href="/tarif">
          Voir les plans
        </Link>
      </section>
    </>
  );
}