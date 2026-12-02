import type { ReactNode } from "react";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { getPublicSettings } from "@/features/content/settings-queries";

export default async function PublicLayout({ children }: { children: ReactNode }) {
  const settings = await getPublicSettings();
  return (
    <>
      <SiteHeader settings={settings} />
      <main id="main-content" className="page-fade">{children}</main>
      <SiteFooter settings={settings} />
    </>
  );
}
