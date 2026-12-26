import { GUIDES } from "@/config";

export default function Guides() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12">
      <h1 className="font-display text-4xl font-bold text-teal">
        Гайды и советы
      </h1>
      <p className="mt-2 text-muted-foreground">
        Короткие подсказки для новичков и не только
      </p>

      <div className="mt-10 grid gap-6 md:grid-cols-2">
        {GUIDES.map((guide, i) => (
          <article
            key={i}
            className={`rise-in rounded-2xl p-6 ${
              i % 2 === 0 ? "bg-beige" : "bg-mint/50"
            }`}
            style={{ animationDelay: `${i * 70}ms` }}
          >
            <span className="text-xs font-bold uppercase tracking-wide text-coral">
              {guide.level}
            </span>
            <h2 className="mt-1 font-display text-2xl font-semibold text-teal">
              {guide.title}
            </h2>
            <p className="mt-2 text-base leading-relaxed text-foreground/85">
              {guide.text}
            </p>
          </article>
        ))}
      </div>
    </div>
  );
}
