"use client"

import { CheckCircle2, X } from "lucide-react"
import { useCart } from "@/context/CartContext"
import { formatPrice } from "@/lib/utils"
import type { Product } from "@/types"

interface PricingSectionProps {
  product: Product
}

export function PricingSection({ product }: PricingSectionProps) {
  const { addItem, items } = useCart()

  const tierFeatures: Record<string, string[]> = {
    "10 Days": [
      "1x PhytoFlex Gold (500ml)",
      "10 Days Dosage",
      "Standard Support",
    ],
    "1 Month": [
      "3x PhytoFlex Gold (500ml)",
      "Advanced Biomarker Tracking",
      "Priority Clinical Support",
      "FREE Delivery",
    ],
    "3 Month": [
      "9x PhytoFlex Gold (500ml)",
      "VIP Restoration Coaching",
      "Free Shipping",
      "Best Value - 35% Off",
    ],
  }

  const tierExcludes: Record<string, string[]> = {
    "10 Days": ["Priority Support"],
  }

  return (
    <section className="py-20 md:py-32 bg-surface-container-low px-margin-mobile md:px-gutter-md scroll-mt-20" id="pricing" aria-labelledby="pricing-heading">
      <div className="max-w-container-max mx-auto">
        <div className="text-center mb-12 sm:mb-16">
          <h2
            id="pricing-heading"
            className="text-4xl sm:text-display-sm md:text-display-lg leading-[1.05] font-extrabold mb-5 sm:mb-6 text-balance"
          >
            Choose Your Peak <span className="text-primary-container">Protocol</span>
          </h2>
          <p className="text-body-md sm:text-body-lg text-on-surface-variant max-w-2xl mx-auto">Invest in clinical-strength recovery with our flexible subscription models. Each bottle contains 500ml of clinical-grade PhytoFlex Gold.</p>
        </div>
        <div className="grid md:grid-cols-3 gap-6 sm:gap-8 max-w-5xl mx-auto" role="list">
          {product.tiers.map((tier) => {
            const inCart = items.some(
              (i) => i.productId === product.id && i.tier.label === tier.label
            )
            const features = tierFeatures[tier.label] || []
            const excludes = tierExcludes[tier.label] || []
            const isPopular = tier.isPopular || (tier.label === "1 Month")

            return (
              <article
                key={tier.label}
                className={`p-5 sm:p-8 rounded-2xl flex flex-col relative transition-all duration-300 hover:-translate-y-1 ${isPopular
                  ? "bg-gradient-to-b from-surface-container-highest/90 to-surface-container-high border-2 border-primary-container md:scale-105 shadow-2xl shadow-primary-container/10"
                  : "bg-surface-container-low/90 border border-outline-variant/20 hover:border-outline-variant/40"
                }`}
                role="listitem"
                aria-label={`${tier.label} supply plan at ${formatPrice(tier.price)}`}
              >
                {isPopular && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-gradient-to-r from-primary-container to-amber-500 text-on-primary-container px-4 py-1 rounded-full text-xs font-black uppercase tracking-widest z-10 shadow-lg shadow-primary-container/30">
                    Most Popular
                  </div>
                )}
                <div className="text-label-sm sm:text-label-md font-semibold text-primary uppercase tracking-widest mb-3 sm:mb-4">
                  {tier.label === "10 Days" ? "Discovery Phase" : tier.label === "1 Month" ? "Saturation Phase" : "Transformation Phase"}
                </div>
                <h3 className="text-xl sm:text-headline-md font-extrabold mb-2 text-white">
                  {tier.label === "10 Days" ? "10 Days Supply" : tier.label === "1 Month" ? "1 Month Supply" : "3 Months Supply"}
                </h3>
                <div className="mb-6 pb-4 border-b border-white/5">
                  <p className="text-3xl sm:text-4xl font-extrabold text-on-surface">
                    {formatPrice(tier.price)}{" "}
                    <span className="text-xs sm:text-sm font-normal text-on-surface-variant">
                      / {tier.quantity} bottle{tier.quantity > 1 ? "s" : ""}
                    </span>
                  </p>
                  {tier.label === "1 Month" && (
                    <p className="text-primary-container font-bold text-xs sm:text-sm mt-1.5 flex items-center gap-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-primary-container" /> You save Rs. 330 Total
                    </p>
                  )}
                  {tier.label === "3 Month" && (
                    <p className="text-secondary font-bold text-xs sm:text-sm mt-1.5 flex items-center gap-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-secondary" /> Best Value - 35% Off
                    </p>
                  )}
                </div>
                <ul className="space-y-3 sm:space-y-4 mb-6 sm:mb-8 flex-grow" aria-label={`Features included in ${tier.label} supply`}>
                  {features.map((f) => (
                    <li key={f} className="flex items-start gap-2.5 sm:gap-3">
                      <CheckCircle2 className="text-secondary w-4 h-4 sm:w-5 sm:h-5 mt-0.5 shrink-0" aria-hidden="true" />
                      <span className="text-body-sm sm:text-body-md text-on-surface font-medium">{f}</span>
                    </li>
                  ))}
                  {excludes.map((f) => (
                    <li key={f} className="flex items-start gap-2.5 sm:gap-3 text-on-surface-variant/60">
                      <X className="w-4 h-4 sm:w-5 sm:h-5 mt-0.5 shrink-0" aria-hidden="true" />
                      <span className="text-body-sm sm:text-body-md">{f}</span>
                    </li>
                  ))}
                </ul>
                <button
                  onClick={() =>
                    addItem({
                      productId: product.id,
                      productName: product.name,
                      tier,
                    })
                  }
                  disabled={inCart}
                  className={`w-full py-3.5 sm:py-4 rounded-xl font-bold text-sm sm:text-base transition-all active:scale-95 ${
                    isPopular
                      ? "bg-gradient-to-r from-primary-container to-amber-600 text-on-primary-container hover:opacity-90 shadow-lg shadow-primary-container/25"
                      : "border border-primary-container/60 text-primary-container hover:bg-primary-container/10"
                  } ${inCart ? "opacity-50 cursor-not-allowed" : ""}`}
                  aria-label={inCart ? `${tier.label} supply added to cart` : `Add ${tier.label} supply to cart for ${formatPrice(tier.price)}`}
                >
                  {inCart ? "Added to Cart" : "Select Protocol"}
                </button>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
