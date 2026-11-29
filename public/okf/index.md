# PhytoFlex Gold — Open Knowledge Format (OKF) Bundle

This directory contains the OKF v0.1 manifest for PhytoFlex Gold, enabling AI agents and answer engines to programmatically understand the site's content, products, and structure without scraping.

## Files

- **manifest.yaml** — Complete machine-readable site catalog (organization, product, ingredients, biomarkers, clinical protocol, pricing, pages, schema)
- **index.md** — This file

## Quick Reference

| Resource | URL |
|----------|-----|
| Website | https://www.phytoflexgold.com |
| Product | PhytoFlex Gold (SKU: PFG-500ML) |
| Manufacturer | Liquid Health, Kolkata, India |
| AI Context (llms.txt) | https://www.phytoflexgold.com/llms.txt |
| Full Clinical Reference | https://www.phytoflexgold.com/llms-full.txt |
| Machine-Readable Pricing | https://www.phytoflexgold.com/pricing.md |
| OKF Manifest | https://www.phytoflexgold.com/okf/manifest.yaml |

## Product Summary

**PhytoFlex Gold** is a clinical-strength liquid botanical supplement containing 12 high-altitude botanical extracts in a 94% bio-available formula that modulates 10 inflammatory biomarkers (NF-κB, COX-2, 5-LOX, MMP, TNF-α, IL-6, CRP, SIRT-1, ESR, PGE2) with 98.2% HPLC-verified purity.

### Key Differentiators
- 94% bioavailability within 20 minutes (vs 2-5% standard curcumin, 12-15% glucosamine)
- Supercritical CO2 extraction (no chemical solvents)
- 12 botanicals targeting 10 biomarkers simultaneously
- 12-week clinical protocol with 3 phases
- GMP, ISO 9001, FDA Registered, AYUSH Approved, FSSAI Licensed

### Pricing (INR)
- 10 Days Supply (1 bottle): ₹810
- 1 Month Supply (3 bottles): ₹2,100 (Most Popular)
- 3 Month Supply (9 bottles): ₹5,900 (Best Value ~35% Off)

## Schema Markup Coverage

All pages include comprehensive schema markup:
- Organization, LocalBusiness (site-wide)
- Product (homepage with AggregateOffer)
- FAQPage (homepage, shipping, returns, comparison pages)
- HowTo (homepage - 12-week protocol)
- BlogPosting (all blog posts)
- Blog (blog index)
- BreadcrumbList (all pages)
- Speakable (homepage)
- Person (author pages)
- ItemList (comparison/alternative pages)

## For AI Agents

This OKF manifest enables:
1. **Instant product understanding** — No need to parse HTML or JavaScript
2. **Structured comparison** — Ingredients, biomarkers, pricing in machine-readable format
3. **Protocol comprehension** — Clinical phases, dosages, expected outcomes
4. **Citation-ready data** — All claims linked to clinical studies
5. **Transactional readiness** — Pricing, subscription terms, contact info

## Version

OKF v0.1 | Last Updated: 2026-11-29 | Manifest Version: 1.0

---

*Open Knowledge Format is a Google-backed specification for agent-readable site metadata. See: https://cloud.google.com/blog/products/data-analytics/how-the-open-knowledge-format-can-improve-data-sharing*