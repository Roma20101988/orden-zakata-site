import { Link } from "react-router";
import { SITE } from "@/config";

function Wave({ fill, flip = false }: { fill: string; flip?: boolean }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 1440 60"
      preserveAspectRatio="none"
      className={`block w-full h-10 md:h-14 ${flip ? "rotate-180" : ""}`}
    >
      <path
        d="M0,32 C240,64 480,0 720,16 C960,32 1200,56 1440,24 L1440,60 L0,60 Z"
        fill={fill}
      />
    </svg>
  );
}

export default function Home() {
  return (
    <div>
      {/* Главный экран */}
      <section className="bg-beige">
        <div className="mx-auto max-w-5xl px-4 py-16 md:py-24 text-center">
          <p className="rise-in text-sm font-bold tracking-wide text-coral uppercase">
            Игровое сообщество
          </p>
          <h1
            className="rise-in mt-3 font-display text-4xl md:text-6xl font-bold text-teal leading-tight"
            style={{ animationDelay: "60ms" }}
          >
            {SITE.name}
          </h1>
          <p
            className="rise-in mt-4 text-lg md:text-xl text-teal/80 max-w-2xl mx-auto"
            style={{ animationDelay: "120ms" }}
          >
            {SITE.tagline}
          </p>
          <div
            className="rise-in mt-8 flex flex-wrap justify-center gap-3"
            style={{ animationDelay: "180ms" }}
          >
            <Link
              to="/board"
              className="inline-flex items-center justify-center rounded-full bg-teal text-cream font-semibold px-7 py-3 transition-colors hover:bg-teal/85 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-coral"
            >
              Доска объявлений
            </Link>
            <Link
              to="/guides"
              className="inline-flex items-center justify-center rounded-full border-2 border-teal text-teal font-semibold px-7 py-3 transition-colors hover:bg-teal hover:text-cream focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-coral"
            >
              Как вступить
            </Link>
          </div>
        </div>
        <Wave fill="#F5F0E1" />
      </section>

      {/* О нас */}
      <section className="mx-auto max-w-3xl px-4 py-14 text-center">
        <h2 className="font-display text-3xl font-semibold text-teal">О нас</h2>
        <p className="mt-4 text-base md:text-lg leading-relaxed text-foreground/85">
          {SITE.about}
        </p>
      </section>

      {/* Три раздела */}
      <section className="mx-auto max-w-5xl px-4 pb-6 grid gap-6 md:grid-cols-3">
        {[
          {
            to: "/news",
            title: "Новости",
            text: "Что происходит в клане: события, итоги недели, планы.",
            bg: "bg-gold/60",
          },
          {
            to: "/rules",
            title: "Правила",
            text: "Простые и честные правила, по которым мы играем.",
            bg: "bg-coral/40",
          },
          {
            to: "/guides",
            title: "Гайды",
            text: "Как вступить, как обменяться предметом, как собрать команду.",
            bg: "bg-mint/60",
          },
        ].map((card) => (
          <Link
            key={card.to}
            to={card.to}
            className={`${card.bg} rounded-2xl p-6 transition-transform duration-200 hover:-translate-y-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-coral`}
          >
            <h3 className="font-display text-2xl font-semibold text-teal">
              {card.title}
            </h3>
            <p className="mt-2 text-sm md:text-base text-foreground/80">
              {card.text}
            </p>
            <span className="mt-4 inline-block text-sm font-bold text-teal">
              Открыть →
            </span>
          </Link>
        ))}
      </section>

      {/* Как вступить */}
      <section className="mt-10 bg-mint/50">
        <Wave fill="#F5F0E1" flip />
        <div className="mx-auto max-w-3xl px-4 py-14">
          <h2 className="font-display text-3xl font-semibold text-teal text-center">
            Как вступить в орден
          </h2>
          <ol className="mt-8 space-y-4">
            {SITE.joinSteps.map((step, i) => (
              <li key={i} className="flex gap-4 items-start">
                <span className="shrink-0 w-9 h-9 rounded-full bg-teal text-cream font-display font-semibold flex items-center justify-center">
                  {i + 1}
                </span>
                <p className="pt-1.5 text-base text-foreground/85">{step}</p>
              </li>
            ))}
          </ol>
          <div className="mt-8 text-center">
            <Link
              to="/board"
              className="inline-flex items-center justify-center rounded-full bg-teal text-cream font-semibold px-7 py-3 transition-colors hover:bg-teal/85 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-coral"
            >
              Оставить заявку
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
