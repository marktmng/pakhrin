import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import { getPublicSiteSettings } from "@/lib/site-settings";

export default async function SiteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const settings =
    await getPublicSiteSettings();

  return (
    <>

      <Navbar />

      <main>
        {children}
      </main>

      <Footer settings={settings} />
    </>
  );
}
