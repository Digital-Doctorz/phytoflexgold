import { ShieldCheck, PackageCheck, Activity, Leaf, Lock } from "lucide-react"

const iconMap: Record<string, React.ReactNode> = {
  verified_user: <ShieldCheck aria-hidden="true" />,
  inventory_2: <PackageCheck aria-hidden="true" />,
  health_metrics: <Activity aria-hidden="true" />,
  eco: <Leaf aria-hidden="true" />,
  security: <Lock aria-hidden="true" />,
}

export function TrustBar() {
  const badges = [
    { icon: "verified_user", label: "GMP CERTIFIED" },
    { icon: "inventory_2", label: "ISO 9001" },
    { icon: "health_metrics", label: "FDA REGISTERED" },
    { icon: "eco", label: "AYUSH APPROVED" },
    { icon: "security", label: "FSSAI LICENSED" },
  ]

  return (
    <section className="bg-surface-container-lowest/90 py-6 sm:py-8 border-y border-outline-variant/15 overflow-hidden backdrop-blur-sm" aria-label="Certifications and trust badges">
      <div className="flex whitespace-nowrap animate-scroll items-center" role="list">
        {[...badges, ...badges, ...badges].map((badge, i) => (
          <div key={i} className="flex items-center gap-2 sm:gap-2.5 px-4 sm:px-8 text-on-surface-variant hover:text-secondary transition-all [&_svg]:w-5 [&_svg]:h-5 sm:[&_svg]:w-6 sm:[&_svg]:h-6 [&_svg]:text-secondary shrink-0" role="listitem">
            {iconMap[badge.icon]}
            <span className="font-extrabold text-xs sm:text-sm tracking-wider uppercase">{badge.label}</span>
          </div>
        ))}
      </div>
    </section>
  )
}
