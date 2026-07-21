import { getServiceBySlug } from "@/components/pricing/data/Services";
import ServicePage from "@/components/pricing/service-pages/ServicePage";
import { Metadata } from "next";

export async function generateMetadata(): Promise<Metadata> {
  const service = getServiceBySlug("software-development");
  
  return {
    title: service?.metadata.title || "Software Development | Pakhreen",
    description: service?.metadata.description || "Custom software development services.",
    openGraph: {
      title: service?.metadata.title || "Software Development | Pakhreen",
      description: service?.metadata.description || "Custom software development services.",
      images: service?.metadata.ogImage ? [service.metadata.ogImage] : [],
    },
  };
}

export default function SoftwareDevelopmentPage() {
  const service = getServiceBySlug("software-development");
  
  if (!service) {
    return <div>Service not found</div>;
  }
  
  return <ServicePage service={service} />;
}