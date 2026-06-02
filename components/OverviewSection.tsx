import Image from "next/image";
import { Container } from "./Container";
import { SectionTitle } from "./SectionTitle";
import { Reveal } from "./Reveal";

export function OverviewSection() {
  return (
    <section className="section-pad bg-white">
      <Container className="grid items-center gap-10 lg:grid-cols-2">
        <Reveal>
          <SectionTitle align="left" eyebrow="Konsep Hunian" title="Lingkungan Tertata, Akses Mudah, Harga Terjangkau" text="Graha Asri Residence dirancang untuk keluarga yang ingin memiliki rumah pertama dengan lingkungan aman, jalan rapi, dan akses harian yang praktis." />
          <p className="leading-8 text-slate-600">Area perumahan dibuat nyaman untuk aktivitas keluarga, mulai dari akses kendaraan, ruang terbuka sederhana, hingga suasana lingkungan yang hangat untuk bertetangga.</p>
        </Reveal>
        <Reveal className="grid grid-cols-2 gap-4">
          <Image src="/assets/images/home/overview-gate.jpg" alt="Gerbang perumahan" width={520} height={640} className="h-full min-h-72 rounded-2xl object-cover shadow-soft" />
          <div className="grid gap-4">
            <Image src="/assets/images/home/overview-road.jpg" alt="Jalan perumahan" width={520} height={300} className="h-40 rounded-2xl object-cover shadow-soft sm:h-52" />
            <Image src="/assets/images/home/hero-family-front-house.jpg" alt="Keluarga di depan rumah" width={520} height={300} className="h-40 rounded-2xl object-cover shadow-soft sm:h-52" />
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
