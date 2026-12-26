import { RULES } from "@/config";

export default function Rules() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12">
      <h1 className="font-display text-4xl font-bold text-teal">Правила</h1>
      <p className="mt-2 text-muted-foreground">
        Их немного, и все они — про уважение и честную игру
      </p>

      <ol className="mt-10 space-y-6">
        {RULES.map((rule, i) => (
          <li
            key={i}
            className="rise-in flex gap-4 items-start"
            style={{ animationDelay: `${i * 60}ms` }}
          >
            <span className="shrink-0 w-10 h-10 rounded-full bg-gold text-teal font-display font-semibold flex items-center justify-center text-lg">
              {i + 1}
            </span>
            <div>
              <h2 className="font-display text-xl font-semibold text-teal">
                {rule.title}
              </h2>
              <p className="mt-1 text-base leading-relaxed text-foreground/85">
                {rule.text}
              </p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
