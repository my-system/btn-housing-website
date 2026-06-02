import Image from "next/image";
import { Bath, BedDouble, Car, Eye, Home, Ruler } from "lucide-react";
import { whatsappLink } from "@/lib/data";
import { Button } from "./Button";

export function HouseTypeCard({ house }: { house: { slug?: string; name: string; price: string; image: string; building: string; land: string; beds: string; baths: string; carport: string; badge?: string; description: string } }) {
  const specs = [
    [Ruler, `LB ${house.building}`],
    [Home, `LT ${house.land}`],
    [BedDouble, house.beds],
    [Bath, house.baths],
    [Car, house.carport]
  ] as const;

  return (
    <article className="overflow-hidden rounded-2xl bg-white shadow-soft">
      <Image src={house.image} alt={house.name} width={760} height={480} className="h-64 w-full object-cover" />
      <div className="p-6">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <h3 className="font-heading text-2xl font-bold text-deep">{house.name}</h3>
            <p className="mt-1 text-sm text-slate-500">{house.description}</p>
          </div>
          <div className="text-right">
            {house.badge ? <p className="mb-2 rounded-full bg-accent px-4 py-2 text-xs font-bold text-deep">{house.badge}</p> : null}
            <p className="rounded-full bg-soft px-4 py-2 text-sm font-bold text-primary">{house.price}</p>
          </div>
        </div>
        <div className="mt-5 grid gap-3 sm:grid-cols-2">
          {specs.map(([Icon, label]) => (
            <span key={label} className="flex items-center gap-2 rounded-xl bg-light px-3 py-2 text-sm font-semibold text-slate-700">
              <Icon size={17} className="text-primary" /> {label}
            </span>
          ))}
        </div>
        <div className="mt-5 rounded-xl bg-soft p-4">
          <p className="mb-3 text-sm font-bold text-deep">Ringkasan spesifikasi</p>
          <div className="grid grid-cols-2 gap-x-4 gap-y-2 text-sm text-slate-600">
            <span>Luas bangunan</span><strong className="text-right text-deep">{house.building}</strong>
            <span>Luas tanah</span><strong className="text-right text-deep">{house.land}</strong>
            <span>Ruang tidur</span><strong className="text-right text-deep">{house.beds.replace(" Kamar Tidur", "")}</strong>
          </div>
        </div>
        <div className="mt-6 grid gap-3 sm:grid-cols-2">
          {house.slug ? <Button href={`/tipe-rumah#${house.slug}`} variant="primary" className="gap-2"><Eye size={17} /> Lihat Detail</Button> : null}
          <Button href={whatsappLink} variant="whatsapp" className="w-full">Tanya Unit</Button>
        </div>
      </div>
    </article>
  );
}
