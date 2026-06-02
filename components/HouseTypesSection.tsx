import { houseTypes } from "@/lib/data";
import { Container } from "./Container";
import { HouseTypeCard } from "./HouseTypeCard";
import { SectionTitle } from "./SectionTitle";
import { Reveal } from "./Reveal";

export function HouseTypesSection() {
  return (
    <section id="tipe-rumah" className="section-pad bg-white">
      <Container>
        <SectionTitle eyebrow="Tipe Rumah" title="Pilih Tipe Rumah Sesuai Kebutuhan Keluarga" text="Dua pilihan unit fungsional untuk kebutuhan rumah pertama maupun keluarga yang sedang berkembang." />
        <div className="grid gap-7 lg:grid-cols-2">
          {houseTypes.map((house) => (
            <Reveal key={house.slug}><HouseTypeCard house={house} /></Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
