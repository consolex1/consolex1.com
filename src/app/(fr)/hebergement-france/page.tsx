import type { Metadata } from 'next';
import { withSocial } from '@/lib/social';
import Link from 'next/link';

export const metadata: Metadata = withSocial('/hebergement-france', {
  alternates: {
    canonical: 'https://consolex1.com/hebergement-france',
    languages: {
      fr: 'https://consolex1.com/hebergement-france',
      en: 'https://consolex1.com/en/france-hosting',
    },
  },
  title: 'Hébergement en France | consolex1',
  description:
    'Découvrez l’infrastructure de consolex1 située à Paris, dans le datacenter Equinix PA5, et les services gérés avec Pterodactyl.',
  keywords: [
    'hébergement france',
    'hébergement français',
    'hébergeur français',
    'hosting france',
    'serveur en france',
    'serveur hébergement france',
    'france hosting',
    'equinix pa5',
    'hebergement france',
    'consolex1',
  ],
} as Metadata);

const benefits = [
  {
    title: 'Localisation à Paris',
    description:
      'L’infrastructure consolex1 est hébergée à Paris, en France, dans le datacenter Equinix PA5.',
  },
  {
    title: 'Une localisation ne garantit pas la latence',
    description:
      'La distance géographique peut compter, mais les temps de réponse dépendent aussi du fournisseur d’accès et du routage entre chaque utilisateur et le serveur.',
  },
  {
    title: 'Gestion par Pterodactyl',
    description:
      'Les instances se gèrent depuis le panel, avec accès aux fichiers, au SFTP et à la console en direct.',
  },
];

export default function HebergementFrancePage() {
  return (
    <>
      <section className="my-[clamp(3rem,7vw,5rem)] mt-8! sm:mt-10! [.hero~main_&]:mt-2! **:data-[reveal=header]:animate-rise [.hero~main_&_h1]:text-[clamp(1.35rem,2.4vw,1.85rem)] [.hero~main_&_h1]:max-w-[34ch]" data-intro>
        <div className="mb-8 max-w-176 sm:mb-10 [&_h1]:text-[clamp(1.9rem,5.2vw,3.1rem)] [&_h1]:leading-[1.08] [&_h1]:tracking-[-.03em] [&_h2]:text-[clamp(1.5rem,3.4vw,2.1rem)] [&_p]:mt-4 [&_p]:mb-0 [&_p]:max-w-160 [&_p]:text-base [&_p]:leading-[1.7] [&_p]:text-soft sm:[&_p]:text-[1.05rem] **:data-cta:mt-2" data-reveal="header">
          <span className="mb-4 inline-flex items-center gap-2 font-mono text-[.72rem] font-medium uppercase tracking-[.08em] text-mute before:size-[.4rem] before:bg-accent">France • Datacenter Equinix PA5</span>
          <h1>Hébergement en France</h1>
          <p className="mt-4 mb-0 max-w-160 text-base leading-[1.7] text-soft sm:text-[1.05rem]">
            consolex1 propose un hébergement basé en France pour les projets web, les bots Discord, les applications Node.js et Python et les petits services utiles au quotidien.
          </p>
        </div>
      </section>

      <section className="my-[clamp(3rem,7vw,5rem)]">
        <div className="mb-8 max-w-176 sm:mb-10 [&_h1]:text-[clamp(1.9rem,5.2vw,3.1rem)] [&_h1]:leading-[1.08] [&_h1]:tracking-[-.03em] [&_h2]:text-[clamp(1.5rem,3.4vw,2.1rem)] [&_p]:mt-4 [&_p]:mb-0 [&_p]:max-w-160 [&_p]:text-base [&_p]:leading-[1.7] [&_p]:text-soft sm:[&_p]:text-[1.05rem] **:data-cta:mt-2" data-reveal="header">
          <h2>Infrastructure et accès aux services</h2>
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

      <p className="my-6 text-[.95rem] text-soft">
        Les chiffres d’activité sont consultables sur la <Link className="underline underline-offset-4 hover:text-ink" href="/stats">page Statistiques</Link>, où ils sont chargés dynamiquement.
      </p>

      <section className="relative mt-[clamp(3rem,7vw,5rem)] flex flex-col items-start justify-between gap-6 rounded-2xl border border-line-strong border-l-[3px] border-l-accent bg-panel p-6 sm:flex-row sm:items-center sm:p-10 [&_h2]:text-[clamp(1.5rem,3.4vw,2.1rem)] [&_p]:mt-3 [&_p]:mb-0 [&_p]:max-w-136 [&_p]:text-soft" data-reveal>
        <div>
          <h2>Vous cherchez un hébergeur français ?</h2>
          <p>consolex1 peut convenir aux petits projets qui veulent gérer leurs services depuis Pterodactyl plutôt qu’administrer un VPS.</p>
        </div>
        <Link className="group/btn relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-lg border border-transparent font-semibold no-underline cursor-pointer transition-[translate,box-shadow,background-color,background-size,border-color,color] duration-200 ease-soft active:translate-x-0 active:translate-y-0 active:shadow-none min-h-11 px-5 py-2.5 text-[.95rem] bg-brand text-on-brand hover:-translate-x-px hover:-translate-y-px hover:shadow-[3px_3px_0_0_var(--c-accent)] after:content-['→'] after:-ml-2 after:w-0 after:overflow-hidden after:opacity-0 after:transition-[width,margin,opacity] after:duration-200 hover:after:ml-0 hover:after:w-4 hover:after:opacity-100" data-cta href="/tarif">
          Explorer les offres
        </Link>
      </section>
    </>
  );
}