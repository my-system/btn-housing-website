"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { faqs } from "@/lib/data";
import { Container } from "./Container";
import { SectionTitle } from "./SectionTitle";

export function FaqSection() {
  const [open, setOpen] = useState(0);
  return (
    <section className="section-pad bg-light">
      <Container>
        <SectionTitle eyebrow="FAQ" title="Pertanyaan yang Sering Ditanyakan" />
        <div className="mx-auto max-w-3xl space-y-3">
          {faqs.map(([question, answer], index) => (
            <div key={question} className="rounded-2xl bg-white shadow-sm">
              <button type="button" id={`faq-trigger-${index}`} aria-expanded={open === index} aria-controls={`faq-panel-${index}`} className="flex w-full items-center justify-between gap-4 px-5 py-5 text-left font-heading font-bold text-deep" onClick={() => setOpen(open === index ? -1 : index)}>
                {question}<ChevronDown className={`shrink-0 transition ${open === index ? "rotate-180" : ""}`} />
              </button>
              {open === index ? <p id={`faq-panel-${index}`} role="region" aria-labelledby={`faq-trigger-${index}`} className="px-5 pb-5 leading-7 text-slate-600">{answer}</p> : null}
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
