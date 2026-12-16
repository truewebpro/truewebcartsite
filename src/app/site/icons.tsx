// src/app/site/icons.tsx
import {
  ArrowLeftRight, BookOpen, Boxes, Building2, CircleHelp, Code2, Coffee, Globe, LayoutGrid, LayoutTemplate, Link2, Mail,
  Megaphone, MessageCircle, Package, PenTool, Play, Plug, Receipt, Search, Shirt, ShoppingCart, Smartphone, Sparkles,
  Store, Truck,
} from "lucide-react";
import type { MenuIcon } from "./links";
import { SOCIAL_LINKS } from "./social";

const MAP = {
  cart: ShoppingCart, globe: Globe, layout: LayoutTemplate, grid: LayoutGrid, phone: Smartphone, link: Link2,
  shirt: Shirt, cup: Coffee, spark: Sparkles, box: Package,
  book: BookOpen, play: Play, move: ArrowLeftRight, help: CircleHelp, chat: MessageCircle, mail: Mail,
  pen: PenTool, code: Code2, plug: Plug, search: Search, megaphone: Megaphone, store: Store,
  truck: Truck, receipt: Receipt, boxes: Boxes, building: Building2,
} as const;

/** Coloured tile tints, cycled by position. Text colour first, tile colour second. */
const TINTS: [string, string][] = [
  ["#D92A04", "rgba(217,42,4,0.12)"],
  ["#2450B8", "rgba(36,80,184,0.12)"],
  ["#0F8A55", "rgba(15,138,85,0.12)"],
  ["#B7791F", "rgba(183,121,31,0.14)"],
  ["#6B4BC8", "rgba(107,75,200,0.12)"],
  ["#1F7FB7", "rgba(31,127,183,0.12)"],
];

export function IconTile({ icon, index, size = 38 }: { icon: MenuIcon; index: number; size?: number }) {
  const Icon = MAP[icon];
  const [fg, bg] = TINTS[index % TINTS.length];
  return (
    <span
      aria-hidden
      className="shrink-0 inline-flex items-center justify-center rounded-xl"
      style={{ width: size, height: size, background: bg, color: fg }}
    >
      <Icon className="w-[18px] h-[18px]" strokeWidth={2} />
    </span>
  );
}

// Our seven real social profiles, each with the network's own icon. Opens in a new tab.
export function SocialIcons({ size = "md" }: { size?: "md" | "lg" }) {
  const box = size === "lg" ? "w-11 h-11" : "w-9 h-9";
  const ic = size === "lg" ? 20 : 17;
  return (
    <ul className="flex flex-wrap gap-2">
      {SOCIAL_LINKS.map((s) => (
        <li key={s.name}>
          <a
            href={s.href}
            target="_blank"
            rel="noopener"
            aria-label={`TrueWebCart on ${s.name}`}
            title={s.name}
            data-mono={s.mono || undefined}
            style={{ "--soc-c": s.color, "--soc-bg": s.fill } as React.CSSProperties}
            className={`tw-soc inline-flex ${box} rounded-full items-center justify-center bg-[var(--h-chip)] border border-[var(--h-card-bd)] text-[var(--h-text)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--h-text)]`}
          >
            <svg width={ic} height={ic} viewBox="0 0 24 24" fill="currentColor" aria-hidden focusable="false">
              <path d={s.path} />
            </svg>
          </a>
        </li>
      ))}
    </ul>
  );
}
