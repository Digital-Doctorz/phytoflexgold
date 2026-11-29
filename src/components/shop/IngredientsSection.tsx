import Image from "next/image"

// Local optimized images (WebP/AVIF served via Next.js Image optimization)
const ingredientImages = {
  boswellia: "/ingredients/optimized/boswellia-serrata.webp",
  nirgundi: "/ingredients/optimized/nirgundi.webp",
  malkangni: "/ingredients/optimized/malkangni.webp",
  rosehip: "/ingredients/optimized/rosehip.webp",
  ginger: "/ingredients/optimized/ginger.webp",
  hadjod: "/ingredients/optimized/hadjod.webp",
  fenugreek: "/ingredients/optimized/fenugreek.webp",
  ashwagandha: "/ingredients/optimized/ashwagandha.webp",
  bamboo: "/ingredients/optimized/bamboo.webp",
  rasna: "/ingredients/optimized/rasna.webp",
}

const ingredients = [
  { name: "Boswellia Serrata", tag: "ACTIVE LIPOXYGENASE INHIBITOR", color: "text-primary-container", img: ingredientImages.boswellia, desc: "Derived from high-potency AKBA acids, our Boswellia extract provides superior 5-LOX inhibition. This clinical-grade resin is essential for rapid joint discomfort reduction and cellular integrity.", definition: "Boswellia Serrata is a high-potency AKBA-rich extract that directly inhibits 5-lipoxygenase (5-LOX), the enzyme producing leukotrienes — powerful inflammatory mediators in joint tissue. Clinical studies show 70% of participants reported improved joint comfort within 7 days.", points: ["Superior 5-LOX Inflammation Inhibition", "Significantly Reduces Daily Discomfort", "Optimized Concentration of AKBA Acids"], side: "left" },
  { name: "Nirgundi", tag: "BIO-ACTIVE ANALGESIC", color: "text-secondary", img: ingredientImages.nirgundi, desc: "A cornerstone of traditional recovery, Nirgundi offers powerful muscle relaxant and anti-histaminic support. Our extraction process preserves the delicate botanical profile for maximum biological uptake.", definition: "Nirgundi (Vitex negundo) is a bio-active analgesic with muscle-relaxant and anti-histaminic properties. It provides direct joint discomfort relief while supporting the body's natural recovery processes without synthetic sedatives.", points: ["Powerful Bio-Active Pain Support", "Advanced Muscle Relaxant Properties", "Sustained Anti-Histaminic Support"], side: "right" },
]

const gallery = [
  { name: "Malkangni", desc: "Enhances neuro-signaling and provides critical cognitive clarity support during physical exertion.", definition: "Malkangni (Celastrus paniculatus) supports neuro-signaling and cognitive clarity during physical exertion. It enhances synaptic transmission and protects neural tissue from oxidative stress.", img: ingredientImages.malkangni },
  { name: "Rosehip", desc: "Rich in GOPO bio-actives, providing structural support for sensitive cartilage membranes.", definition: "Rosehip (Rosa canina) provides GOPO bio-actives that protect cartilage membranes and reduce inflammatory signaling. Studies show significant pain reduction and mobility improvement in osteoarthritis.", img: ingredientImages.rosehip },
  { name: "Ginger", desc: "Blocks PGE2 synthesis and provides a vital warming sensation to boost localized circulation.", definition: "Ginger (Zingiber officinale) blocks prostaglandin E2 (PGE2) synthesis, reducing pain-inducing prostaglandins. It supports localized circulation and enhances the absorption of other botanicals.", img: ingredientImages.ginger },
]

const foundations = [
  { name: "Ashwagandha", desc: "Adaptogenic cortisol management and physical stress recovery protocols.", definition: "Ashwagandha (Withania somnifera) is an adaptogen that manages cortisol levels and supports physical stress recovery. It reduces systemic inflammation markers and improves physical performance in clinical studies.", img: ingredientImages.ashwagandha },
  { name: "Young Bamboo", desc: "High-silica organic source optimized for collagen synthesis and bone density.", definition: "Young Bamboo provides a high-silica organic source essential for collagen synthesis and bone density maintenance. Silica is a critical cofactor for connective tissue formation.", img: ingredientImages.bamboo },
  { name: "Rasna", desc: "Traditional Ayurvedic relief for complex neuralgic and joint-related discomfort.", definition: "Rasna (Pluchea lanceolata) is a traditional Ayurvedic herb for neuralgic and joint-related discomfort relief. It supports the nervous system's response to inflammatory signals in joint tissue.", img: ingredientImages.rasna },
]

export function IngredientsSection() {
  return (
    <section className="py-20 md:py-32 bg-surface-container-low scroll-mt-20" id="ingredients" aria-labelledby="ingredients-heading">
      <div className="max-w-container-max mx-auto px-margin-mobile md:px-gutter-md">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-14 md:mb-24">
          <p className="text-label-md font-semibold text-primary-container uppercase tracking-widest mb-4">
            CURATED FORMULATION
          </p>
          <h2
            id="ingredients-heading"
            className="text-4xl sm:text-display-sm md:text-display-lg font-extrabold leading-[1.05] mb-5 sm:mb-6 text-balance"
          >
            The Alchemy of Pure <span className="text-secondary italic">Botanical</span> Precision
          </h2>
          <p className="text-body-md sm:text-body-lg text-on-surface-variant leading-relaxed">
            PhytoFlex Gold is a masterwork of molecular engineering. By targeting
            10 critical joint health biomarkers, we&apos;ve created an ecosystem of
            recovery powered by clinical-grade extractions.
          </p>
        </div>

        {/* Ingredient Cards */}
        <div className="space-y-12 sm:space-y-20 md:space-y-36">
          {ingredients.map((ing, i) => (
            <article
              key={ing.name}
              className={`grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 lg:gap-16 items-center ${i % 2 === 1 ? "lg:grid-flow-col-dense" : ""}`}
            >
              <div className={`overflow-hidden rounded-2xl shadow-2xl border border-white/5 ${i % 2 === 1 ? "lg:order-2" : ""}`}>
                <Image
                  alt={`${ing.name} - key botanical ingredient in PhytoFlex Gold clinical joint supplement`}
                  className="w-full aspect-[4/3] object-cover transition-transform duration-700 hover:scale-105"
                  src={ing.img}
                  loading="lazy"
                  width={800}
                  height={600}
                />
              </div>
              <div className={i % 2 === 1 ? "lg:order-1 lg:text-right" : ""}>
                <p className={`text-label-sm sm:text-label-md font-semibold ${ing.color} uppercase tracking-widest mb-2 sm:mb-3`}>{ing.tag}</p>
                <h3 className="text-2xl sm:text-headline-lg font-bold mb-3 sm:mb-4 text-white">{ing.name}</h3>
                <p className="text-body-sm sm:text-body-lg text-on-surface-variant mb-5 sm:mb-6 leading-relaxed">{ing.desc}</p>
                {ing.definition && (
                  <div className="bg-surface-container-high/50 border-l-2 border-l-primary-container border border-outline-variant/15 rounded-xl p-3.5 sm:p-5 mb-5 sm:mb-6 max-w-xl backdrop-blur-sm" aria-label={`${ing.name} definition`}>
                    <p className="text-body-xs sm:text-body-sm md:text-body-md text-on-surface font-medium leading-relaxed">{ing.definition}</p>
                  </div>
                )}
                <div className={`space-y-3 sm:space-y-4 ${i % 2 === 1 ? "flex flex-col items-end" : ""}`}>
                  {ing.points.map((point, pi) => (
                    <div
                      key={pi}
                      className={`flex items-center gap-3 sm:gap-4 border-b border-white/5 pb-3 sm:pb-4 last:border-0 w-full ${i % 2 === 1 ? "justify-end" : ""}`}
                    >
                      <span className={`${ing.color} font-black text-base sm:text-lg shrink-0`}>{String(pi + 1).padStart(2, "0")}</span>
                      <span className="text-body-sm sm:text-body-md font-medium text-on-surface">{point}</span>
                    </div>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5 sm:gap-8 mt-14 sm:mt-24 md:mt-36">
          {gallery.map((item) => (
            <article key={item.name}>
              <div className="aspect-square overflow-hidden rounded-2xl mb-5 sm:mb-6">
                <Image
                  alt={`${item.name} - botanical ingredient in PhytoFlex Gold supplement`}
                  className="w-full h-full object-cover transition-transform duration-700 hover:scale-110"
                  src={item.img}
                  loading="lazy"
                  width={400}
                  height={400}
                                  />
              </div>
              <h3 className="text-xl sm:text-headline-md font-bold mb-2">{item.name}</h3>
              <p className="text-body-md text-on-surface-variant leading-relaxed">{item.desc}</p>
              {item.definition && (
                <p className="text-body-sm text-on-surface-variant leading-relaxed mt-3 pt-3 border-t border-white/5 font-medium">{item.definition}</p>
              )}
            </article>
          ))}
        </div>

        {/* Bone & Resilience Row */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 sm:gap-8 mt-12 sm:mt-20 md:mt-32">
          <article className="flex flex-col sm:flex-row gap-4 sm:gap-6 items-center sm:items-start text-center sm:text-left bg-surface-container-lowest/80 p-5 sm:p-8 rounded-2xl border border-white/5 shadow-md">
            <div className="w-20 h-20 sm:w-28 sm:h-28 rounded-full shrink-0 overflow-hidden border-2 border-primary-container shadow-lg">
              <Image
                alt="Hadjod - bone-setting herb for connective tissue healing"
                className="w-full h-full object-cover"
                src={ingredientImages.hadjod}
                loading="lazy"
                width={112}
                height={112}
              />
            </div>
            <div>
              <h3 className="text-xl sm:text-headline-md font-bold text-primary-container mb-2 sm:mb-3">Hadjod</h3>
              <p className="text-body-sm sm:text-body-md text-on-surface-variant leading-relaxed">
                The legendary &apos;Bone-Setter&apos; herb. Accelerates the healing of connective tissues and optimizes calcium absorption within the skeletal matrix for long-term density.
              </p>
              <p className="text-body-xs sm:text-body-sm text-on-surface-variant/80 leading-relaxed mt-2.5 pt-2.5 border-t border-white/5 font-medium">
                Hadjod (Cissus quadrangularis) is a traditional bone-setting herb that accelerates connective tissue healing and optimizes calcium absorption for skeletal density. It supports the structural integrity of joints and bones.
              </p>
            </div>
          </article>
          <article className="flex flex-col sm:flex-row gap-4 sm:gap-6 items-center sm:items-start text-center sm:text-left bg-surface-container-lowest/80 p-5 sm:p-8 rounded-2xl border border-white/5 shadow-md">
            <div className="w-20 h-20 sm:w-28 sm:h-28 rounded-full shrink-0 overflow-hidden border-2 border-secondary shadow-lg">
              <Image
                alt="Fenugreek - metabolic catalyst for enhanced bioavailability"
                className="w-full h-full object-cover"
                src={ingredientImages.fenugreek}
                loading="lazy"
                width={112}
                height={112}
              />
            </div>
            <div>
              <h3 className="text-xl sm:text-headline-md font-bold text-secondary mb-2 sm:mb-3">Fenugreek</h3>
              <p className="text-body-sm sm:text-body-md text-on-surface-variant leading-relaxed">
                A metabolic catalyst providing anti-inflammatory support while significantly enhancing the bioavailability of other bio-active compounds in the formula.
              </p>
              <p className="text-body-xs sm:text-body-sm text-on-surface-variant/80 leading-relaxed mt-2.5 pt-2.5 border-t border-white/5 font-medium">
                Fenugreek (Trigonella foenum-graecum) is a metabolic catalyst that enhances the bioavailability of other bio-actives in the formula while providing its own anti-inflammatory and metabolic support properties.
              </p>
            </div>
          </article>
        </div>

        {/* Foundations Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5 sm:gap-8 bg-surface-container-lowest/70 p-5 sm:p-10 rounded-3xl border border-white/5 mt-12 sm:mt-20 md:mt-32 shadow-lg">
          {foundations.map((item) => (
            <article key={item.name} className="text-center">
              <div className="w-20 h-20 mx-auto mb-5 rounded-2xl overflow-hidden shadow-lg grayscale hover:grayscale-0 transition-all duration-500">
                <Image
                  className="w-full h-full object-cover"
                  src={item.img}
                  alt={`${item.name} - foundational botanical in PhytoFlex Gold`}
                  loading="lazy"
                  width={80}
                  height={80}
                                  />
              </div>
              <h4 className="text-lg sm:text-headline-md font-bold mb-2">{item.name}</h4>
              <p className="text-body-md text-on-surface-variant leading-relaxed">{item.desc}</p>
              {item.definition && (
                <p className="text-body-sm text-on-surface-variant leading-relaxed mt-3 pt-3 border-t border-white/5 font-medium">{item.definition}</p>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
