import PricingCTA from "./pricing/PricingCTA";
import PricingHero from "./pricing/PricingHero";
import PricingPlans from "./pricing/PricingPlans";
import ServicePricing from "./pricing/ServicePricing";
import SupportPlans from "./pricing/SupportPlans";

export default function PricingCard() {
  return (
    <section className="bg-[#191814]">
      <PricingHero />

      <PricingPlans />
      
      <SupportPlans/>

      <ServicePricing /> 

      <PricingCTA />
    </section>
  );
}