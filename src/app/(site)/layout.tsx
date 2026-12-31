import { SiteFooter } from "@/features/site-shell/site-footer";

/** Shell of the public salon pages. The client and admin panels get their own layouts. */
export default function SiteLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <>
      {children}
      <SiteFooter />
    </>
  );
}
