import { Container } from "@/components/Container";

export default function Loading() {
  return (
    <section className="bg-light pt-32">
      <Container className="grid min-h-[60vh] gap-6 py-16">
        <div className="h-10 max-w-md animate-pulse rounded-xl bg-slate-200" />
        <div className="grid gap-4 md:grid-cols-3">
          <div className="h-52 animate-pulse rounded-2xl bg-slate-200" />
          <div className="h-52 animate-pulse rounded-2xl bg-slate-200" />
          <div className="h-52 animate-pulse rounded-2xl bg-slate-200" />
        </div>
      </Container>
    </section>
  );
}
