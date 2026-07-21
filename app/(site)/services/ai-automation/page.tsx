import { getServiceBySlug } from "@/components/pricing/data/Services";
import ServicePage from "@/components/pricing/service-pages/ServicePage";
import { Metadata } from "next";

export async function generateMetadata(): Promise<Metadata> {
  const service = getServiceBySlug("ai-automation");
  
  return {
    title: service?.metadata.title || "AI Automation | Pakhreen",
    description: service?.metadata.description || "AI automation services.",
    openGraph: {
      title: service?.metadata.title || "AI Automation | Pakhreen",
      description: service?.metadata.description || "AI automation services.",
      images: service?.metadata.ogImage ? [service.metadata.ogImage] : [],
    },
  };
}

export default function AIAutomationPage() {
  const service = getServiceBySlug("ai-automation");
  
  if (!service) {
    return <div>Service not found</div>;
  }
  
  return <ServicePage service={service} />;
}