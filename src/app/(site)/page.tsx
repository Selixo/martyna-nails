import { site } from "@/config/site";
import { CtaBand } from "@/features/home/cta-band";

export default function Home() {
  return (
    <main className="flex flex-col gap-24 bg-blush pb-28">
      <div className="grid min-h-dvh place-items-center px-6 text-center">
        <div>
          <p className="mb-3 text-brand text-eyebrow uppercase">Strona w budowie</p>
          <h1 className="font-display text-display-hero">
            {site.name.split(" ")[0]} <em className="text-brand">Nails</em>
          </h1>
        </div>
      </div>
      <CtaBand />
    </main>
  );
}
