"use client";

import { Service } from "../data/Services";
import CTA from "./CTA";
import FAQ from "./FAQ";
import Features from "./Features";
import Hero from "./Hero";
import Overview from "./Overview";
import PricingSection from "./PricingSection";
import Process from "./Process";
import Technologies from "./Technologies";

interface ServicePageProps {
  service: Service;
}

export default function ServicePage({ service }: ServicePageProps) {
  return (
    <main className="bg-[#0a0a0a]">
      <Hero service={service} />
      <Overview service={service} />
      <Features service={service} />
      <Process service={service} />
      <Technologies service={service} />
      <PricingSection service={service} />
      <FAQ service={service} />
      <CTA />
    </main>
  );
}