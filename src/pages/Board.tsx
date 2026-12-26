import { useState } from "react";
import type { FormEvent } from "react";
import { trpc } from "@/providers/trpc";
import { ANNOUNCEMENT_CATEGORIES } from "@contracts/announcements";

const CATEGORY_STYLE: Record<string, string> = {
  team: "bg-coral/50 text-teal",
  trade: "bg-gold/60 text-teal",
  market: "bg-mint/60 text-teal",
  other: "bg-beige text-teal",
};

function formatDate(d: Date | string) {
  const date = d instanceof Date ? d : new Date(d);
  return date.toLocaleString("ru-RU", {
    day: "numeric",
    month: "long",
    hour: "2-digit",
    minute: "2-digit",
  });
}

export default function Board() {
  const [filter, setFilter] = useState<string | undefined>(undefined);
  const [author, setAuthor] = useState("");
  const [category, setCategory] = useState("team");
  const [title, setTitle] = useState("");
  const [text, setText] = useState("");
  const [contact, setContact] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  const utils = trpc.useUtils();
  const list = trpc.announcements.list.useQuery(
    filter ? { category: filter as never } : {},
  );
  const create = trpc.announcements.create.useMutation({
    onSuccess: () => {
      utils.announcements.list.invalidate();
      setTitle("");
      setText("");
      setContact("");
      setError("");
      setSuccess(true);
      window.setTimeout(() => setSuccess(false), 4000);
    },
    onError: (e) => {
      setError("Не получилось опубликовать. Проверь поля и попробуй ещё раз.");
      console.error(e);
    },
  });

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    setError("");
    if (author.trim().length < 2) return setError("Напиши свой ник (минимум 2 символа).");
    if (title.trim().length < 3) return setError("Заголовок слишком короткий (минимум 3 символа).");
    if (text.trim().length < 5) return setError("Расскажи чуть подробнее (минимум 5 символов).");
    create.mutate({
      category: category as never,
      author: author.trim(),
      title: title.trim(),
      text: text.trim(),
      contact: contact.trim() || undefined,
    });
  }

  return (
    <div className="mx-auto max-w-3xl px-4 py-12">
      <h1 className="font-display text-4xl font-bold text-teal">Объявления</h1>
      <p className="mt-2 text-muted-foreground">
        Ищите команду, обменивайтесь предметами, договаривайтесь о сделках
      </p>

      {/* Фильтры */}
      <div className="mt-8 flex flex-wrap gap-2" role="group" aria-label="Фильтр по категориям">
        <button
          onClick={() => setFilter(undefined)}
          className={`rounded-full px-4 py-2 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-coral ${
            !filter ? "bg-teal text-cream" : "bg-beige text-teal hover:bg-gold/60"
          }`}
        >
          Все
        </button>
        {ANNOUNCEMENT_CATEGORIES.map((c) => (
          <button
            key={c.id}
            onClick={() => setFilter(c.id)}
            className={`rounded-full px-4 py-2 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-coral ${
              filter === c.id ? "bg-teal text-cream" : "bg-beige text-teal hover:bg-gold/60"
            }`}
          >
            {c.label}
          </button>
        ))}
      </div>

      {/* Форма */}
      <form onSubmit={onSubmit} className="mt-10 rounded-2xl bg-beige p-6">
        <h2 className="font-display text-2xl font-semibold text-teal">
          Добавить объявление
        </h2>
        <div className="mt-4 grid gap-4 md:grid-cols-2">
          <label className="block">
            <span className="text-sm font-semibold text-teal">Твой ник *</span>
            <input
              value={author}
              onChange={(e) => setAuthor(e.target.value)}
              maxLength={64}
              placeholder="Например, SunsetFox"
              className="mt-1 w-full rounded-xl border border-transparent bg-cream px-4 py-2.5 text-base outline-none transition-shadow focus:border-coral focus:ring-2 focus:ring-coral/40"
            />
          </label>
          <label className="block">
            <span className="text-sm font-semibold text-teal">Категория *</span>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="mt-1 w-full rounded-xl border border-transparent bg-cream px-4 py-2.5 text-base outline-none transition-shadow focus:border-coral focus:ring-2 focus:ring-coral/40"
            >
              {ANNOUNCEMENT_CATEGORIES.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.label}
                </option>
              ))}
            </select>
          </label>
        </div>
        <label className="block mt-4">
          <span className="text-sm font-semibold text-teal">Заголовок *</span>
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            maxLength={120}
            placeholder="Например, «Ищу двоих на вечерний рейд»"
            className="mt-1 w-full rounded-xl border border-transparent bg-cream px-4 py-2.5 text-base outline-none transition-shadow focus:border-coral focus:ring-2 focus:ring-coral/40"
          />
        </label>
        <label className="block mt-4">
          <span className="text-sm font-semibold text-teal">Текст объявления *</span>
          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            maxLength={2000}
            rows={4}
            placeholder="Подробности: время, цель, что предлагаешь или ищешь…"
            className="mt-1 w-full rounded-xl border border-transparent bg-cream px-4 py-2.5 text-base outline-none transition-shadow focus:border-coral focus:ring-2 focus:ring-coral/40 resize-y"
          />
        </label>
        <label className="block mt-4">
          <span className="text-sm font-semibold text-teal">
            Как с тобой связаться <span className="font-normal text-muted-foreground">(необязательно)</span>
          </span>
          <input
            value={contact}
            onChange={(e) => setContact(e.target.value)}
            maxLength={120}
            placeholder="Ник в игре или Telegram"
            className="mt-1 w-full rounded-xl border border-transparent bg-cream px-4 py-2.5 text-base outline-none transition-shadow focus:border-coral focus:ring-2 focus:ring-coral/40"
          />
        </label>

        {error && (
          <p role="alert" className="mt-4 text-sm font-semibold text-red-700">
            {error}
          </p>
        )}
        {success && (
          <p role="status" className="mt-4 text-sm font-semibold text-teal">
            Готово! Объявление опубликовано ниже.
          </p>
        )}

        <button
          type="submit"
          disabled={create.isPending}
          className="mt-6 inline-flex items-center justify-center rounded-full bg-teal text-cream font-semibold px-7 py-3 transition-colors hover:bg-teal/85 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-coral disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {create.isPending ? "Публикуем…" : "Опубликовать"}
        </button>
      </form>

      {/* Список */}
      <div className="mt-10">
        {list.isLoading && (
          <p className="py-8 text-center text-muted-foreground">Загружаем объявления…</p>
        )}
        {list.isError && (
          <p className="py-8 text-center text-red-700">
            Не удалось загрузить объявления. Попробуй обновить страницу.
          </p>
        )}
        {list.data && list.data.length === 0 && (
          <div className="py-10 text-center">
            <p className="font-display text-xl text-teal">Пока пусто</p>
            <p className="mt-1 text-muted-foreground">
              Стань первым, кто добавит объявление!
            </p>
          </div>
        )}
        <div className="space-y-4">
          {list.data?.map((a) => (
            <article key={a.id} className="rise-in rounded-2xl border border-beige bg-card p-5">
              <div className="flex flex-wrap items-center gap-2">
                <span className={`rounded-full px-3 py-1 text-xs font-bold ${CATEGORY_STYLE[a.category] ?? "bg-beige text-teal"}`}>
                  {ANNOUNCEMENT_CATEGORIES.find((c) => c.id === a.category)?.label ?? a.category}
                </span>
                <span className="text-xs text-muted-foreground">
                  {formatDate(a.createdAt)}
                </span>
              </div>
              <h3 className="mt-2 font-display text-xl font-semibold text-teal">
                {a.title}
              </h3>
              <p className="mt-1 text-base leading-relaxed text-foreground/85 whitespace-pre-wrap">
                {a.text}
              </p>
              <p className="mt-3 text-sm text-muted-foreground">
                <span className="font-semibold text-teal">{a.author}</span>
                {a.contact ? ` · связь: ${a.contact}` : ""}
              </p>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
