export interface Author {
  slug: string
  name: string
  title: string
  credentials: string
  bio: string
  avatar: string
  specialties: string[]
  social?: {
    linkedin?: string
    twitter?: string
    orcid?: string
  }
}

export const authors: Record<string, Author> = {
  "dr-rajesh-sharma": {
    slug: "dr-rajesh-sharma",
    name: "Dr. Rajesh Sharma",
    title: "Chief Scientific Officer",
    credentials: "MD, PhD (Pharmacology), Fellow of Indian College of Physicians",
    bio: "Dr. Sharma leads clinical research at Liquid Health with over 15 years of experience in botanical pharmacology and inflammatory pathway modulation. He has authored 40+ peer-reviewed publications on natural anti-inflammatory compounds and their clinical applications in joint health. His work on multi-target botanical formulations has been cited in major pharmacology texts.",
    avatar: "/authors/dr-rajesh-sharma.jpg",
    specialties: [
      "Botanical Pharmacology",
      "Inflammatory Pathway Modulation",
      "Clinical Trial Design",
      "Ayurvedic Medicine Integration"
    ],
    social: {
      linkedin: "https://linkedin.com/in/dr-rajesh-sharma-pharmacology",
      orcid: "https://orcid.org/0000-0000-0000-0000"
    }
  },
  "dr-priya-nambiar": {
    slug: "dr-priya-nambiar",
    name: "Dr. Priya Nambiar",
    title: "Lead Formulation Scientist",
    credentials: "PhD (Phytochemistry), MSc (Medicinal Chemistry)",
    bio: "Dr. Nambiar specializes in the extraction, standardization, and bioavailability optimization of high-altitude botanical extracts. She developed the supercritical CO2 extraction protocols used in PhytoFlex Gold and has pioneered liquid delivery systems that achieve 94% bioavailability. Her research focuses on preserving the full phytochemical profile during extraction.",
    avatar: "/authors/dr-priya-nambiar.jpg",
    specialties: [
      "Phytochemistry & Extraction Science",
      "Bioavailability Optimization",
      "Supercritical CO2 Technology",
      "Phytochemical Profiling"
    ],
    social: {
      linkedin: "https://linkedin.com/in/dr-priya-nambiar-phytochemistry",
      orcid: "https://orcid.org/0000-0000-0000-0000"
    }
  },
  "dr-arjun-mehta": {
    slug: "dr-arjun-mehta",
    name: "Dr. Arjun Mehta",
    title: "Clinical Research Director",
    credentials: "MD (Internal Medicine), DM (Clinical Pharmacology)",
    bio: "Dr. Mehta designs and oversees clinical protocols for botanical supplements at Liquid Health. He established the 12-week PhytoFlex Gold clinical protocol and has conducted multiple real-world evidence studies on joint health outcomes. His work bridges traditional Ayurvedic wisdom with modern evidence-based medicine standards.",
    avatar: "/authors/dr-arjun-mehta.jpg",
    specialties: [
      "Clinical Protocol Development",
      "Real-World Evidence Generation",
      "Joint Health Outcomes Research",
      "Integrative Medicine"
    ],
    social: {
      linkedin: "https://linkedin.com/in/dr-arjun-mehta-clinical",
      orcid: "https://orcid.org/0000-0000-0000-0000"
    }
  }
}

export function getAuthor(slug: string): Author | undefined {
  return authors[slug]
}

export function getAllAuthors(): Author[] {
  return Object.values(authors)
}