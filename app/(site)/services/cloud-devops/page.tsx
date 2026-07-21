import { getServiceBySlug } from "@/components/pricing/data/Services";
import ServicePage from "@/components/pricing/service-pages/ServicePage";
import { Metadata } from "next";

export async function generateMetadata(): Promise<Metadata> {
  const service = getServiceBySlug("cloud-devops");
  
  return {
    title: service?.metadata.title || "Cloud & DevOps | Pakhreen",
    description: service?.metadata.description || "Cloud & DevOps services.",
    openGraph: {
      title: service?.metadata.title || "Cloud & DevOps | Pakhreen",
      description: service?.metadata.description || "Cloud & DevOps services.",
      images: service?.metadata.ogImage ? [service.metadata.ogImage] : [],
    },
  };
}

export default function CloudDevOpsPage() {
  const service = getServiceBySlug("cloud-devops");
  
  if (!service) {
    return <div>Service not found</div>;
  }
  
  return <ServicePage service={service} />;
}