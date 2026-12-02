// src/app/partners/PartnerAvatar.tsx: a partner's logo, or their initials when they have none.
import { colour, initials } from "./hire-data";

export default function PartnerAvatar({ company, logo, big }: { company: string; logo?: string | null; big?: boolean }) {
  const cls = `gx-dirav${big ? " gx-big" : ""}`;
  if (logo) {
    return (
      <span className={`${cls} gx-img`}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={logo} alt={`${company} logo`} width={big ? 84 : 58} height={big ? 84 : 58} loading="lazy" decoding="async" />
      </span>
    );
  }
  return <span className={cls} style={{ background: `linear-gradient(140deg, ${colour(company)}, #9FB2D6)` }} aria-hidden>{initials(company)}</span>;
}
