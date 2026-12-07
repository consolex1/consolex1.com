"use client";

import { useEffect, useMemo, useState } from "react";
import type { CSSProperties, FormEvent } from "react";

type Criterion = { key: string; label: string };
type Review = {
  id: string;
  provider: string;
  ratings: Record<string, number>;
  comment: string;
  createdAt: string;
};

const criteria: Criterion[] = [
  { key: "performance", label: "Performances" },
  { key: "uptime", label: "Disponibilité / stabilité" },
  { key: "support", label: "Support client" },
  { key: "ease", label: "Facilité d’utilisation" },
  { key: "value", label: "Rapport qualité / prix" },
  { key: "features", label: "Fonctionnalités" },
];

export default function HostingComparator({ locale = "fr" }: { locale?: "fr" | "en" }) {
  const en = locale === "en";
  const [provider, setProvider] = useState("");
  const [ratings, setRatings] = useState<Record<string, number>>(Object.fromEntries(criteria.map((c) => [c.key, 3])));
  const [comment, setComment] = useState("");
  const [reviews, setReviews] = useState<Review[]>([]);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem("consolex1-hosting-reviews-v1");
      if (raw) setReviews(JSON.parse(raw) as Review[]);
    } catch {
      setReviews([]);
    }
    setReady(true);
  }, []);

  const average = (values: number[]) => values.length ? values.reduce((sum, n) => sum + n, 0) / values.length : 0;
  const score = useMemo(() => average(criteria.map((c) => ratings[c.key] ?? 3)), [ratings]);

  function saveReview(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const name = provider.trim();
    if (!name) return;
    const review: Review = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2)}`,
      provider: name,
      ratings,
      comment: comment.trim(),
      createdAt: new Date().toISOString(),
    };
    const next = [review, ...reviews].slice(0, 30);
    setReviews(next);
    localStorage.setItem("consolex1-hosting-reviews-v1", JSON.stringify(next));
    setProvider("");
    setComment("");
    setRatings(Object.fromEntries(criteria.map((c) => [c.key, 3])));
  }

  function removeReview(id: string) {
    const next = reviews.filter((review) => review.id !== id);
    setReviews(next);
    localStorage.setItem("consolex1-hosting-reviews-v1", JSON.stringify(next));
  }

  const panel = "rounded-xl border border-line bg-panel p-5 sm:p-6";
  const muted = "text-sm leading-relaxed text-mute";

  return (
    <div className="my-10 space-y-8">
      <section className={panel}>
        <div className="mb-6">
          <span className="font-mono text-xs uppercase tracking-wider text-accent">
            {en ? "Community comparison" : "Comparaison d’hébergeurs"}
          </span>
          <h2 className="mt-2 text-2xl">{en ? "Rate another hosting provider" : "Évaluez un autre hébergeur"}</h2>
          <p className={`${muted} mt-2`}>
            {en ? "Compare your experience with another provider against consolex1. Rate each criterion from 1 to 5." : "Comparez votre expérience chez un autre hébergeur avec consolex1. Attribuez une note de 1 à 5 à chaque critère."}
          </p>
        </div>

        <form onSubmit={saveReview} className="space-y-6">
          <label className="block space-y-2">
            <span className="text-sm font-semibold text-ink">{en ? "Provider name" : "Nom de l’hébergeur"}</span>
            <input
              required
              maxLength={70}
              value={provider}
              onChange={(event) => setProvider(event.target.value)}
              placeholder={en ? "e.g. AnotherHost" : "Ex. : MonAutreHébergeur"}
              className="min-h-11 w-full rounded-lg border border-line bg-page px-3 text-ink outline-none focus:border-accent"
            />
          </label>

          <div className="grid gap-5 sm:grid-cols-2">
            {criteria.map((criterion) => (
              <label key={criterion.key} className="rating-control group block rounded-xl border border-line bg-page/60 p-4 transition-colors hover:border-line-strong">
                <span className="mb-4 flex items-center justify-between gap-3 text-sm font-semibold text-ink">
                  <span>{criterion.label}</span>
                  <span className="rating-value" aria-live="polite">
                    <strong>{ratings[criterion.key]}</strong><span>/5</span>
                  </span>
                </span>
                <input
                  type="range"
                  min="1"
                  max="5"
                  step="1"
                  value={ratings[criterion.key]}
                  onChange={(event) =>
                    setRatings((current) => ({ ...current, [criterion.key]: Number(event.target.value) }))
                  }
                  style={{ "--range-progress": `${((ratings[criterion.key] - 1) / 4) * 100}%` } as CSSProperties}
                  className="rating-slider"
                  aria-label={criterion.label}
                  aria-valuetext={`${ratings[criterion.key]} / 5`}
                />
                <span className="mt-3 flex justify-between font-mono text-[11px] text-mute">
                  <span>1 · {en ? "Poor" : "Faible"}</span>
                  <span>5 · {en ? "Excellent" : "Excellent"}</span>
                </span>
              </label>
            ))}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 rounded-lg bg-page p-4">
            <div>
              <p className="m-0 text-sm text-mute">{en ? "Your overall rating" : "Votre note globale"}</p>
              <p className="m-0 mt-1 font-display text-3xl font-bold text-ink">{score.toFixed(1)}<span className="text-base text-mute">/5</span></p>
            </div>
            <p className="m-0 max-w-sm text-xs leading-relaxed text-mute">
              {en ? "This is your personal score, not an independently verified provider rating." : "Il s’agit de votre note personnelle, pas d’une note certifiée de l’hébergeur."}
            </p>
          </div>

          <label className="block space-y-2">
            <span className="text-sm font-semibold text-ink">{en ? "Your feedback (optional)" : "Votre avis (facultatif)"}</span>
            <textarea
              value={comment}
              onChange={(event) => setComment(event.target.value)}
              maxLength={600}
              rows={4}
              placeholder={en ? "What worked well? What could be improved?" : "Qu’avez-vous apprécié ? Que faudrait-il améliorer ?"}
              className="w-full resize-y rounded-lg border border-line bg-page px-3 py-2 text-ink outline-none focus:border-accent"
            />
          </label>
          <button type="submit" className="group/btn relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-lg border border-transparent font-semibold no-underline cursor-pointer transition-[translate,box-shadow,background-color,background-size,border-color,color] duration-200 ease-soft active:translate-x-0 active:translate-y-0 active:shadow-none min-h-11 px-4 py-2 text-[.88rem] sm:min-h-10 bg-brand text-on-brand hover:-translate-x-px hover:-translate-y-px hover:shadow-[3px_3px_0_0_var(--c-accent)] max-[639px]:hidden">
            {en ? "Save my comparison" : "Enregistrer mon évaluation"}
          </button>
        </form>
      </section>

      <section>
        <div className="mb-4 flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 className="text-2xl">{en ? "Your saved comparisons" : "Vos comparaisons enregistrées"}</h2>
            <p className={`${muted} mt-1`}>{en ? "Saved on this device only." : "Enregistrées uniquement sur cet appareil."}</p>
          </div>
          <span className="font-mono text-xs text-mute">{reviews.length} / 30</span>
        </div>
        {!ready ? null : reviews.length === 0 ? (
          <div className={`${panel} ${muted}`}>{en ? "No comparison yet. Add the first provider above." : "Aucune comparaison pour le moment. Ajoutez un premier hébergeur ci-dessus."}</div>
        ) : (
          <div className="grid gap-3">
            {reviews.map((review) => {
              const providerScore = average(criteria.map((c) => review.ratings[c.key] ?? 0));
              return (
                <article key={review.id} className={panel}>
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <h3 className="text-lg">{review.provider}</h3>
                      <p className="mt-1 font-mono text-xs text-mute">{new Date(review.createdAt).toLocaleDateString(en ? "en-GB" : "fr-FR")}</p>
                    </div>
                    <div className="text-right">
                      <p className="font-display text-2xl font-bold text-ink">{providerScore.toFixed(1)}<span className="text-sm text-mute">/5</span></p>
                      <p className="text-xs text-mute">{en ? "Your rating" : "Votre note"}</p>
                    </div>
                  </div>
                  <div className="mt-4 grid gap-2 sm:grid-cols-2">
                    {criteria.map((c) => (
                      <div key={c.key} className="flex justify-between gap-3 text-sm">
                        <span className="text-soft">{c.label}</span>
                        <span className="font-mono text-ink">{review.ratings[c.key]}/5</span>
                      </div>
                    ))}
                  </div>
                  {review.comment && <p className="mt-4 border-t border-line pt-3 text-sm leading-relaxed text-soft">{review.comment}</p>}
                  <button type="button" onClick={() => removeReview(review.id)} className="mt-4 text-xs text-mute underline underline-offset-4 hover:text-ink">
                    {en ? "Delete this comparison" : "Supprimer cette comparaison"}
                  </button>
                </article>
              );
            })}
          </div>
        )}
      </section>
      <p className="text-xs leading-relaxed text-mute">
        {en ? "Prototype limitation: entries are stored in this browser only. They are not sent to consolex1 and do not contribute to a public average. A shared community rating requires a backend, database, moderation and anti-abuse controls." : "Limite actuelle : les évaluations sont stockées dans ce navigateur uniquement. Elles ne sont pas transmises à consolex1 et ne contribuent pas à une moyenne publique. Un véritable classement communautaire nécessite un backend, une base de données, de la modération et des protections anti-abus."}
      </p>
    </div>
  );
}