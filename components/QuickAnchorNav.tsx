import { quickAnchors } from "@/lib/data";
import { Container } from "./Container";

export function QuickAnchorNav() {
  return (
    <section className="sticky top-20 z-30 hidden border-y border-slate-100 bg-white/92 backdrop-blur lg:block">
      <Container>
        <div className="flex items-center justify-center gap-2 py-3">
          {quickAnchors.map((item) => (
            <a key={item.href} href={item.href} className="rounded-full px-5 py-2 text-sm font-bold text-slate-600 transition hover:bg-soft hover:text-primary">
              {item.label}
            </a>
          ))}
        </div>
      </Container>
    </section>
  );
}
