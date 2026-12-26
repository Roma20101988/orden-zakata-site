import { NEWS } from "@/config";

export default function News() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12">
      <h1 className="font-display text-4xl font-bold text-teal">Новости</h1>
      <p className="mt-2 text-muted-foreground">
        События и объявления клана «Орден заката»
      </p>

      <div className="mt-10 space-y-0">
        {NEWS.map((item, i) => (
          <article
            key={i}
            className="rise-in py-6 border-b border-beige last:border-b-0"
            style={{ animationDelay: `${i * 70}ms` }}
          >
            <time className="text-sm font-bold text-coral">{item.date}</time>
            <h2 className="mt-1 font-display text-2xl font-semibold text-teal">
              {item.title}
            </h2>
            <p className="mt-2 text-base leading-relaxed text-foreground/85">
              {item.text}
            </p>
          </article>
        ))}
      </div>
    </div>
  );
}
