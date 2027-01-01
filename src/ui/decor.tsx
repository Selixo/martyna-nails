import type { CSSProperties } from "react";
import { cn } from "@/lib/utils";
import { NAIL_PATH, NAIL_SHINE_PATH, NAIL_VIEWBOX } from "./nail-shape";

const bubbleHighlight =
  "radial-gradient(circle at 32% 26%, rgb(255 255 255 / 0.95) 0 5%, transparent 13%), radial-gradient(circle, transparent 58%, rgb(255 255 255 / 0.55) 72%, transparent)";
const bubbleColours =
  "conic-gradient(rgb(255 170 205 / 0.55), rgb(190 160 255 / 0.45), rgb(255 210 180 / 0.5), rgb(160 225 255 / 0.4), rgb(255 170 205 / 0.55))";

type SoapBubbleProps = {
  size: number;
  style: CSSProperties;
  rising?: { duration: number; delay?: number };
  className?: string;
};

export function SoapBubble({ size, style, rising, className }: SoapBubbleProps) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "pointer-events-none absolute overflow-hidden rounded-full",
        rising && "opacity-55 motion-safe:animate-rise",
        className,
      )}
      style={{
        width: size,
        height: size,
        ...(rising && {
          animationDuration: `${rising.duration}s`,
          animationDelay: `${rising.delay ?? 0}s`,
        }),
        ...style,
      }}
    >
      <span
        className="absolute -inset-1/4 opacity-75 motion-safe:animate-[spin_12s_linear_infinite]"
        style={{ backgroundImage: bubbleColours }}
      />
      <span
        className="absolute inset-0 rounded-full"
        style={{ backgroundImage: bubbleHighlight }}
      />
    </span>
  );
}

type TwinkleProps = {
  style: CSSProperties;
  delay?: number;
  small?: boolean;
  className?: string;
};

export function Twinkle({
  style,
  delay = 0,
  small = false,
  className = "text-brand",
}: TwinkleProps) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "pointer-events-none absolute z-10 motion-safe:animate-twinkle",
        small ? "text-xs" : "text-xl",
        className,
      )}
      style={{ ...style, animationDelay: `${delay}s` }}
    >
      ✦
    </span>
  );
}

export type NailPattern = "plain" | "french" | "flowers" | "dots";

type GlossyNailProps = {
  id: string;
  color: string;
  pattern?: NailPattern;
  className?: string;
};

export function GlossyNail({ id, color, pattern = "plain", className }: GlossyNailProps) {
  return (
    <svg
      aria-hidden="true"
      viewBox={NAIL_VIEWBOX}
      className={cn("block h-auto w-full overflow-visible", className)}
    >
      <defs>
        <clipPath id={`${id}-clip`}>
          <path d={NAIL_PATH} />
        </clipPath>
        <linearGradient id={`${id}-light`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ffffff" stopOpacity="0.45" />
          <stop offset="0.5" stopColor="#ffffff" stopOpacity="0" />
          <stop offset="1" stopColor="#2a1a22" stopOpacity="0.16" />
        </linearGradient>
        {pattern === "dots" && (
          <pattern id={`${id}-dots`} width="9" height="9" patternUnits="userSpaceOnUse">
            <circle cx="4.5" cy="4.5" r="1.6" fill="#ffffff" fillOpacity="0.85" />
          </pattern>
        )}
      </defs>
      <path d={NAIL_PATH} fill="#2a1a22" opacity="0.12" transform="translate(1.5 4)" />
      <g clipPath={`url(#${id}-clip)`}>
        <rect width="64" height="82" fill={color} />
        {pattern === "french" && <path d="M0 0H64V24C48 15 16 15 0 24Z" fill="#fff8f4" />}
        {pattern === "flowers" && (
          <>
            <Flower x={25} y={42} />
            <Flower x={41} y={60} />
          </>
        )}
        {pattern === "dots" && <rect width="64" height="82" fill={`url(#${id}-dots)`} />}
        <rect width="64" height="82" fill={`url(#${id}-light)`} />
      </g>
      <path
        d={NAIL_SHINE_PATH}
        fill="none"
        stroke="#ffffff"
        strokeOpacity="0.7"
        strokeWidth="4"
        strokeLinecap="round"
      />
      <path d={NAIL_PATH} fill="none" stroke="#2a1a22" strokeOpacity="0.12" strokeWidth="0.8" />
    </svg>
  );
}

const PETALS = [0, 72, 144, 216, 288];

function Flower({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`} fill="#e7a3bd">
      {PETALS.map((angle) => (
        <circle
          key={angle}
          cx={Math.sin((angle * Math.PI) / 180) * 4.2}
          cy={-Math.cos((angle * Math.PI) / 180) * 4.2}
          r="3.6"
        />
      ))}
      <circle r="1.8" fill="#e8c36a" />
    </g>
  );
}
