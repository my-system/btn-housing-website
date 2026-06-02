import Image from "next/image";
import { developerCards } from "@/lib/data";
import { Container } from "./Container";
import { SectionTitle } from "./SectionTitle";

export function DeveloperSection() {
  return (
    <section className="section-pad bg-soft">
      <Container className="grid items-center gap-10 lg:grid-cols-2">
        <div className="grid grid-cols-2 gap-4">
          <Image src="/assets/images/developer/developer-office.jpg" alt="Kantor developer" width={600} height={760} className="h-full min-h-80 rounded-2xl object-cover shadow-soft" />
          <Image src="/assets/images/developer/developer-team.jpg" alt="Tim developer" width={600} height={760} className="mt-10 h-full min-h-80 rounded-2xl object-cover shadow-soft" />
        </div>
        <div>
          <SectionTitle align="left" eyebrow="Developer" title="Developer Properti Terpercaya" text="Graha Asri Residence dikembangkan dengan komitmen menghadirkan hunian yang layak, legalitas jelas, dan layanan konsultasi yang membantu pembeli rumah pertama." />
          <div className="grid gap-4 sm:grid-cols-2">
            {developerCards.map((card) => (
              <div key={card.title} className="rounded-2xl bg-white p-5 shadow-sm">
                <card.icon className="mb-4 text-primary" />
                <h3 className="font-heading font-bold text-deep">{card.title}</h3>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
