export interface GalleryImage {
  src: string;
  alt: string;
  category: GalleryCategory;
}

export type GalleryCategory =
  | "Construction Projects"
  | "Interior Design Projects"
  | "Site Visits"
  | "Academic Events"
  | "Professional Events";

export const galleryCategories: GalleryCategory[] = [
  "Construction Projects",
  "Interior Design Projects",
  "Site Visits",
  "Academic Events",
  "Professional Events",
];

export const galleryImages: GalleryImage[] = [
  {
    src: "/images/gallery/construction-1.svg",
    alt: "Residential building construction site",
    category: "Construction Projects",
  },
  {
    src: "/images/gallery/interior-1.svg",
    alt: "Modern living room interior design",
    category: "Interior Design Projects",
  },
  {
    src: "/images/gallery/site-1.svg",
    alt: "Foundation inspection at site",
    category: "Site Visits",
  },
  {
    src: "/images/gallery/academic-1.svg",
    alt: "Research symposium presentation",
    category: "Academic Events",
  },
  {
    src: "/images/gallery/professional-1.svg",
    alt: "Industry networking event",
    category: "Professional Events",
  },
  {
    src: "/images/gallery/construction-2.svg",
    alt: "Commercial building framework",
    category: "Construction Projects",
  },
  {
    src: "/images/gallery/interior-2.svg",
    alt: "Office workspace design",
    category: "Interior Design Projects",
  },
  {
    src: "/images/gallery/site-2.svg",
    alt: "Structural steel inspection",
    category: "Site Visits",
  },
];
