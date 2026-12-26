import { Link, NavLink, Outlet } from "react-router";
import { SITE } from "@/config";

const NAV = [
  { to: "/", label: "Главная", end: true },
  { to: "/news", label: "Новости" },
  { to: "/rules", label: "Правила" },
  { to: "/guides", label: "Гайды" },
  { to: "/board", label: "Объявления" },
];

export default function Layout() {
  return (
    <div className="min-h-dvh flex flex-col bg-cream text-foreground">
      <header className="sticky top-0 z-40 bg-cream/95 backdrop-blur border-b border-beige">
        <div className="mx-auto max-w-5xl px-4 pt-4 flex items-end justify-between gap-4">
          <Link
            to="/"
            className="font-display text-xl md:text-2xl font-semibold text-teal pb-2 shrink-0"
          >
            {SITE.name}
          </Link>
          <nav
            aria-label="Основная навигация"
            className="flex gap-5 overflow-x-auto"
          >
            {NAV.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className="nav-tab"
              >
                {item.label}
              </NavLink>
            ))}
          </nav>
        </div>
      </header>

      <main className="flex-1">
        <Outlet />
      </main>

      <footer className="mt-16 bg-teal text-cream">
        <div className="mx-auto max-w-5xl px-4 py-8 flex flex-col md:flex-row md:items-center gap-3 md:gap-8">
          <p className="font-display text-lg font-semibold">{SITE.name}</p>
          <p className="text-sm text-cream/80">
            Сайт клана: новости, правила, гайды и доска объявлений.
          </p>
          <Link
            to="/board"
            className="md:ml-auto inline-flex items-center justify-center rounded-full bg-cream text-teal font-semibold text-sm px-5 py-2.5 transition-colors hover:bg-gold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-coral"
          >
            К объявлениям
          </Link>
        </div>
      </footer>
    </div>
  );
}
