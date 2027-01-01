import Link from "next/link";
import { cn } from "@/lib/utils";
import { NAIL_PATH, NAIL_SHINE_PATH } from "./nail-shape";

type LogoProps = {
  tone?: "light" | "dark";
  withWordmark?: boolean;
  className?: string;
};

const tones = {
  light: { from: "#E0548C", to: "#A81B55", glyph: "#FFFFFF", name: "text-ink", tag: "text-brand" },
  dark: {
    from: "#FBD0E0",
    to: "#F08AB0",
    glyph: "#3A1F2D",
    name: "text-white",
    tag: "text-brand-soft",
  },
} as const;

function Logo({ tone = "light", withWordmark = true, className }: LogoProps) {
  const t = tones[tone];
  const gradientId = `logo-gradient-${tone}`;
  return (
    <span className={cn("inline-flex items-center gap-3", className)}>
      <svg
        aria-hidden="true"
        width="46"
        height="58"
        viewBox="-2 0 68 82"
        className="flex-none overflow-visible"
      >
        <defs>
          <linearGradient id={gradientId} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor={t.from} />
            <stop offset="1" stopColor={t.to} />
          </linearGradient>
        </defs>
        <path d={NAIL_PATH} fill={`url(#${gradientId})`} />
        <path
          d={NAIL_SHINE_PATH}
          fill="none"
          stroke="#FFFFFF"
          strokeOpacity=".55"
          strokeWidth="4"
          strokeLinecap="round"
        />
        <path
          transform="translate(15.42 58) scale(0.02 -0.02)"
          fill={t.glyph}
          stroke={t.glyph}
          strokeWidth="26"
          strokeLinejoin="round"
          d="M641 159.3 797.9 613.7Q831.4 711.8 820.5 752.1Q809.7 792.4 764.1 792.4Q712.7 792.4 640.5 744.6Q568.3 696.7 496.1 598.8Q424 501 370.9 350.8Q349.4 288.9 337.1 250.6Q324.7 212.3 320 189.7Q315.2 167.2 315.2 151.7Q315.2 127.2 323.2 110.3Q331.2 93.3 331.2 69.2Q331.2 28.7 286.2 4.2Q241.1 -20.3 164.5 -20.3Q104 -20.3 92 23.6Q80 67.6 113.6 161.3L287 654.7Q315.3 734.1 308.1 765.8Q301 797.4 273.5 797.4Q256.8 797.4 236.5 786Q216.1 774.6 186.4 744.1Q171.7 731 162.1 727.3Q152.4 723.6 143.3 727.5Q133.1 732.6 133.4 746.1Q133.8 759.7 144.1 779.5Q183 847.9 250.6 888Q318.3 928.1 397.9 928.1Q451.4 928.1 482 904.1Q512.6 880.1 512.6 832.5Q512.6 802.8 501 764.6Q489.4 726.3 468.9 675.1Q448.4 623.8 420.2 554.8Q392.1 485.8 358.7 394L354.5 430.2Q430.9 617.1 528.2 725.8Q625.4 834.6 723.1 881.3Q820.9 928.1 897.7 928.1Q967.6 928.1 1001.9 898.8Q1036.2 869.5 1033.7 810Q1033.2 782.6 1023.1 748.7Q1013 714.8 994.5 667.7Q975.9 620.6 949.8 554Q923.7 487.5 890.7 394.4L881.2 430.5Q938.5 569.2 1007.6 664.6Q1076.6 760 1149.9 818.1Q1223.2 876.3 1293 902.2Q1362.9 928.1 1421.4 928.1Q1495.3 928.1 1527.7 893.2Q1560 858.4 1558 794.4Q1556 730.4 1525.3 642L1391.3 251.8Q1363.1 170.8 1371.3 139.5Q1379.6 108.2 1405.6 108.2Q1423.5 108.2 1443.4 119.8Q1463.2 131.4 1491.7 161Q1507.2 174.8 1516.8 178.6Q1526.5 182.4 1534.8 178Q1545.5 173 1545.2 159.2Q1544.8 145.5 1534 125.1Q1497.5 58.4 1431.4 19.1Q1365.4 -20.3 1283.6 -20.3Q1224.1 -20.3 1193.9 6.5Q1163.7 33.4 1161.9 85.3Q1160.1 137.2 1185.3 211.3L1322.8 613.7Q1357.5 712 1345.5 752.2Q1333.6 792.4 1289.1 792.4Q1237.6 792.4 1166.1 744.3Q1094.7 696.2 1023.3 598.4Q952 500.6 898.8 350.7Q877.5 289.2 865.1 250.7Q852.8 212.2 848 189.3Q843.3 166.5 843.3 151Q843.3 126.4 851.3 109.6Q859.3 92.7 859.3 68.7Q859.3 28.4 814.1 3.8Q768.9 -20.8 692.6 -20.8Q652.4 -20.8 633.8 -1.7Q615.3 17.4 617.5 57.4Q619.8 97.4 641 159.3Z"
        />
        <circle cx="56" cy="10" r="6.5" fill="#F3D9F4" stroke="#FFFFFF" strokeWidth="1.5" />
        <circle cx="54" cy="8" r="1.8" fill="#FFFFFF" />
      </svg>
      {withWordmark && (
        <span className="flex flex-col gap-2.5">
          <span className={cn("font-display text-[2rem] italic leading-[0.9]", t.name)}>
            Martyna
          </span>
          <span className={cn("font-semibold text-[0.5625rem] tracking-[0.34em]", t.tag)}>
            NAILS STUDIO
          </span>
        </span>
      )}
    </span>
  );
}

type LogoLinkProps = LogoProps & { label?: string };

export function LogoLink({
  label = "Martyna Nails Studio, strona główna",
  ...logo
}: LogoLinkProps) {
  return (
    <Link href="/" aria-label={label} className="block w-fit rounded-sm leading-none">
      <Logo {...logo} />
    </Link>
  );
}
