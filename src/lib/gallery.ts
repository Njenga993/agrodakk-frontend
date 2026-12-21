// Central list of Agrodakk photography.
// Full-size images live in /public/images/gallery, thumbnails in /public/images/gallery/thumbs.
// To add a photo: drop a .webp in both folders and add an entry below.

export type GalleryCategory = "facility" | "processing" | "products" | "team";

export interface GalleryImage {
  file: string;
  alt: string;
  caption: string;
  category: GalleryCategory;
  orientation: "landscape" | "portrait" | "square";
}

export const GALLERY_CATEGORIES: { id: GalleryCategory | "all"; label: string }[] = [
  { id: "all", label: "All" },
  { id: "facility", label: "Our Facility" },
  { id: "processing", label: "Processing" },
  { id: "products", label: "Products" },
  { id: "team", label: "Our Team" },
];

export const GALLERY_IMAGES: GalleryImage[] = [
  { file: "factory-exterior", alt: "Agrodakk Foods processing facility exterior", caption: "Our processing facility in Kitale", category: "facility", orientation: "landscape" },
  { file: "team-at-factory", alt: "Agrodakk team standing in front of the facility", caption: "The Agrodakk team at the factory", category: "team", orientation: "landscape" },
  { file: "sorting-fresh-leaves", alt: "Staff hand-sorting fresh green leaves on drying trays", caption: "Hand-sorting fresh leaves before drying", category: "processing", orientation: "landscape" },
  { file: "kunde-packs", alt: "Packs of dried Kunde cowpea leaves", caption: "Kunde — dehydrated cowpea leaves", category: "products", orientation: "square" },
  { file: "staff-trio-banner", alt: "Three staff members beside the Agrodakk banner", caption: "Connecting farmers to global markets", category: "team", orientation: "portrait" },
  { file: "leaves-drying", alt: "Leafy vegetables spread out to dry", caption: "Leaves drying gently to lock in nutrients", category: "processing", orientation: "landscape" },
  { file: "managu-packs", alt: "Rows of dried Managu packs", caption: "Managu — African nightshade", category: "products", orientation: "square" },
  { file: "sorting-red-chillies", alt: "Staff sorting fresh red chillies", caption: "Sorting red chillies for drying", category: "processing", orientation: "landscape" },
  { file: "terere-managu-packs", alt: "Terere and Managu packs stacked", caption: "Terere and Managu, ready to ship", category: "products", orientation: "portrait" },
  { file: "field-team-review", alt: "Two staff members reviewing records on a phone", caption: "Quality records reviewed on site", category: "team", orientation: "landscape" },
  { file: "terere-packs", alt: "Close-up of Terere amaranth packs", caption: "Terere — common amaranth", category: "products", orientation: "landscape" },
  { file: "staff-with-banner-1", alt: "Staff member in lab coat beside the Agrodakk banner", caption: "Our people", category: "team", orientation: "portrait" },
  { file: "leaves-drying-closeup", alt: "Close-up of dried leaves", caption: "Naturally dried, nothing added", category: "processing", orientation: "landscape" },
  { file: "saga-kunde-packs", alt: "Saga and Kunde packs", caption: "Saga — spider plant", category: "products", orientation: "landscape" },
  { file: "team-banner-yard", alt: "Agrodakk staff group photo in the yard", caption: "The team behind every pack", category: "team", orientation: "landscape" },
  { file: "mixed-vegetable-packs", alt: "Assorted dried vegetable packs", caption: "Our full range of African vegetables", category: "products", orientation: "landscape" },
  { file: "staff-with-banner-2", alt: "Staff member beside the Agrodakk banner", caption: "Our people", category: "team", orientation: "portrait" },
  { file: "packs-ready-for-dispatch", alt: "Packs laid out ready for dispatch", caption: "Packed and ready for dispatch", category: "products", orientation: "landscape" },
  { file: "kunde-packs-table", alt: "Kunde packs laid out on a table", caption: "Kunde fresh off the packing line", category: "products", orientation: "square" },
  { file: "staff-with-banner-3", alt: "Staff member beside the Agrodakk banner", caption: "Our people", category: "team", orientation: "portrait" },
  { file: "kunde-saga-packs", alt: "Kunde and Saga packs", caption: "Kunde and Saga", category: "products", orientation: "landscape" },
  { file: "team-at-factory-wide", alt: "Wide shot of the team at the facility", caption: "One team, from farm to pack", category: "team", orientation: "landscape" },
  { file: "saga-kunde-packs-stack", alt: "Stack of Saga and Kunde packs", caption: "Saga and Kunde stacked", category: "products", orientation: "portrait" },
  { file: "staff-with-banner-4", alt: "Staff member beside the Agrodakk banner", caption: "Our people", category: "team", orientation: "portrait" },
];

export const galleryFull = (file: string) => `/images/gallery/${file}.webp`;
export const galleryThumb = (file: string) => `/images/gallery/thumbs/${file}.webp`;
