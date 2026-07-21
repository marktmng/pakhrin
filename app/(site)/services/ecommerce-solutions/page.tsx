import { getServiceBySlug } from "@/components/pricing/data/Services";
import ServicePage from "@/components/pricing/service-pages/ServicePage";
import { Metadata } from "next";

export async function generateMetadata(): Promise<Metadata> {
  const service = getServiceBySlug("ecommerce-solutions");
  
  return {
    title: service?.metadata.title || "E-Commerce Solutions | Pakhreen",
    description: service?.metadata.description || "E-commerce solutions.",
    openGraph: {
      title: service?.metadata.title || "E-Commerce Solutions | Pakhreen",
      description: service?.metadata.description || "E-commerce solutions.",
      images: service?.metadata.ogImage ? [service.metadata.ogImage] : [],
    },
  };
}

export default function EcommerceSolutionsPage() {
  const service = getServiceBySlug("ecommerce-solutions");
  
  if (!service) {
    return <div>Service not found</div>;
  }
  
  return <ServicePage service={service} />;
}