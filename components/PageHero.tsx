import { Container } from "./Container";

export function PageHero({ title, text }: { title: string; text: string }) {
  return (
    <section className="bg-deep pt-32 text-white">
      <Container className="pb-16">
        <div className="max-w-3xl">
          <p className="mb-3 text-sm font-bold uppercase tracking-[0.18em] text-accent">Graha Asri Residence</p>
          <h1 className="font-heading text-4xl font-extrabold sm:text-5xl">{title}</h1>
          <p className="mt-5 text-lg leading-8 text-white/78">{text}</p>
        </div>
      </Container>
    </section>
  );
}
