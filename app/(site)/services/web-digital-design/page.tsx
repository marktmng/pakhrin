import { getServiceBySlug } from "@/components/pricing/data/Services";
import ServicePage from "@/components/pricing/service-pages/ServicePage";
import { Metadata } from "next";

export async function generateMetadata(): Promise<Metadata> {
  const service = getServiceBySlug("web-digital-design");
  
  return {
    title: service?.metadata.title || "Web & Digital Design | Pakhreen",
    description: service?.metadata.description || "Web & digital design services.",
    openGraph: {
      title: service?.metadata.title || "Web & Digital Design | Pakhreen",
      description: service?.metadata.description || "Web & digital design services.",
      images: service?.metadata.ogImage ? [service.metadata.ogImage] : [],
    },
  };
}

export default function WebDigitalDesignPage() {
  const service = getServiceBySlug("web-digital-design");
  
  if (!service) {
    return <div>Service not found</div>;
  }
  
  return <ServicePage service={service} />;
}