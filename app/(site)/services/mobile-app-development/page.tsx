import { getServiceBySlug } from "@/components/pricing/data/Services";
import ServicePage from "@/components/pricing/service-pages/ServicePage";
import { Metadata } from "next";

export async function generateMetadata(): Promise<Metadata> {
  const service = getServiceBySlug("mobile-app-development");
  
  return {
    title: service?.metadata.title || "Mobile App Development | Pakhreen",
    description: service?.metadata.description || "Mobile app development services.",
    openGraph: {
      title: service?.metadata.title || "Mobile App Development | Pakhreen",
      description: service?.metadata.description || "Mobile app development services.",
      images: service?.metadata.ogImage ? [service.metadata.ogImage] : [],
    },
  };
}

export default function MobileAppDevelopmentPage() {
  const service = getServiceBySlug("mobile-app-development");
  
  if (!service) {
    return <div>Service not found</div>;
  }
  
  return <ServicePage service={service} />;
}