import { site } from "@/config/site";
import { MAP } from "./map-data";

const fromOpenStreetMap = (MAP.source as string) === "openstreetmap";
const label = `Mapa: ${site.name}, ${site.address.street}, ${site.address.postalCode} ${site.address.city}`;

export function LocationMap() {
  return (
    <div className="relative isolate min-h-80 overflow-hidden rounded-[2rem] bg-[#fff3f0] shadow-card md:min-h-110">
      <svg
        role="img"
        aria-label={label}
        viewBox={`0 0 ${MAP.width} ${MAP.height}`}
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 size-full"
      >
        <title>{label}</title>
        {MAP.green && <path d={MAP.green} fill="#ddefe2" />}
        {MAP.water && <path d={MAP.water} fill="#cfe6f2" />}
        {MAP.waterLines && (
          <path
            d={MAP.waterLines}
            fill="none"
            stroke="#cfe6f2"
            strokeWidth="6"
            strokeLinecap="round"
          />
        )}
        {MAP.buildings && <path d={MAP.buildings} fill="#f6dcd6" />}
        {MAP.roads.path && (
          <path
            d={MAP.roads.path}
            fill="none"
            stroke="#ffffff"
            strokeWidth="3"
            strokeDasharray="6 6"
            strokeLinecap="round"
          />
        )}
        <g fill="none" strokeLinecap="round" strokeLinejoin="round">
          {MAP.roads.minor && <path d={MAP.roads.minor} stroke="#f3dad3" strokeWidth="14" />}
          {MAP.roads.major && <path d={MAP.roads.major} stroke="#f3dad3" strokeWidth="24" />}
          {MAP.roads.minor && <path d={MAP.roads.minor} stroke="#ffffff" strokeWidth="11" />}
          {MAP.roads.major && <path d={MAP.roads.major} stroke="#ffffff" strokeWidth="21" />}
        </g>
        {MAP.labels.map((text) => (
          <text
            key={text.text}
            x={text.x}
            y={text.y}
            transform={`rotate(${text.rotate} ${text.x} ${text.y})`}
            textAnchor="middle"
            fontSize="15"
            fill="rgb(42 26 34 / 0.6)"
            style={{ fontFamily: "var(--font-sans)" }}
          >
            {text.text}
          </text>
        ))}
      </svg>

      <div aria-hidden="true" className="pointer-events-none absolute top-1/2 left-1/2">
        <span className="absolute -top-0.5 -left-5.5 h-4 w-11 rounded-full bg-brand/25 motion-safe:animate-pin-pulse" />
        <span className="absolute -top-14 -left-5.5 block motion-safe:animate-pin-bounce">
          <svg aria-hidden="true" width="44" height="56" viewBox="0 0 44 56">
            <path
              d="M22 2C11 2 2 10.6 2 21.4 2 35 22 54 22 54s20-19 20-32.6C42 10.6 33 2 22 2z"
              fill="#c2306b"
            />
            <circle cx="22" cy="21" r="7.5" fill="#ffffff" />
          </svg>
        </span>
        <span className="absolute -top-30 left-0 -translate-x-1/2 whitespace-nowrap rounded-2xl bg-white px-3.5 py-2.5 text-[0.8125rem] text-ink shadow-[0_12px_30px_rgb(122_33_71/0.14)] sm:-top-16 sm:left-8.5 sm:translate-x-0">
          <b className="font-semibold">{site.name}</b>
          <br />
          <span className="text-ink/70">{site.address.street}</span>
        </span>
      </div>

      {fromOpenStreetMap && (
        <a
          href="https://www.openstreetmap.org/copyright"
          target="_blank"
          rel="noopener noreferrer"
          className="absolute right-3 bottom-2.5 rounded-sm bg-white/85 px-1.5 py-0.5 text-[0.6875rem] text-ink-muted hover:text-brand"
        >
          © OpenStreetMap
          <span className="sr-only"> (otwiera się w nowej karcie)</span>
        </a>
      )}
    </div>
  );
}
