export type DesignDiscipline =
  | "All Work"
  | "Campaign Direction"
  | "Brand Identity"
  | "Jewellery & Objects"
  | "Beauty & Botanical"
  | "Lifestyle & Spaces";

export interface DesignWork {
  id: string;
  title: string;
  discipline: Exclude<DesignDiscipline, "All Work">;
  deliverables: string;
  caption: string;
  src: string;
  alt: string;
  aspectClass: string;
  desktopSpanClass: string;
  tabletSpanClass: string;
}

export const DESIGN_DISCIPLINES: DesignDiscipline[] = [
  "All Work",
  "Campaign Direction",
  "Brand Identity",
  "Jewellery & Objects",
  "Beauty & Botanical",
  "Lifestyle & Spaces",
];

export const DESIGN_PILLARS = [
  {
    title: "Brand Identity Design",
    description:
      "Visual vocabulary, bespoke typography systems, print stationery, packaging, and tactile brand worlds.",
  },
  {
    title: "Tone Of Voice",
    description:
      "Editorial verbal identity, narrative positioning, and cohesive messaging crafted for fashion and lifestyle houses.",
  },
  {
    title: "Campaign Art Direction",
    description:
      "Set styling, location casting, lookbook pacing, and visual storytelling built to command cultural attention.",
  },
] as const;

export const DESIGN_PORTFOLIO: DesignWork[] = [
  {
    id: "sandstone-horizon",
    title: "Horizon Meadow Campaign",
    discipline: "Campaign Direction",
    deliverables: "Lookbook Art Direction & Color Grading",
    caption:
      "Golden-hour editorial campaign balancing handloom silk movement against weathered sandstone heritage architecture.",
    src: "/images/editorial/fashion-horizon.jpg",
    alt: "Three models in flowing sage, dusty rose, and ochre ensembles standing in sunlit tall meadow grass before stone fort ruins",
    aspectClass: "aspect-[16/10]",
    desktopSpanClass: "lg:col-span-8",
    tabletSpanClass: "md:col-span-2",
  },
  {
    id: "emerald-polki",
    title: "Emerald Polki Portrait",
    discipline: "Jewellery & Objects",
    deliverables: "Campaign Styling & Studio Lighting",
    caption:
      "Directional studio portraiture pairing heritage uncut diamond and emerald polki craftsmanship with deep forest raw silk.",
    src: "/images/editorial/jewellery-campaign.jpg",
    alt: "Editorial portrait of a woman wearing an emerald and gold polki choker and jhumka earrings against a dark slate background",
    aspectClass: "aspect-[3/4]",
    desktopSpanClass: "lg:col-span-4",
    tabletSpanClass: "md:col-span-1",
  },
  {
    id: "courtyard-couture",
    title: "Courtyard Bridal Monograph",
    discipline: "Campaign Direction",
    deliverables: "Editorial Direction & Print Lookbook",
    caption:
      "Intimate architectural framing in carved Rajasthani sandstone, elevating tonal ivory zari work through quiet natural light.",
    src: "/images/editorial/couture-heritage.jpg",
    alt: "Model in an ivory and muted gold embroidered lehenga standing beside carved sandstone palace arches",
    aspectClass: "aspect-[4/5]",
    desktopSpanClass: "lg:col-span-5",
    tabletSpanClass: "md:col-span-1",
  },
  {
    id: "tactile-identity",
    title: "Midnight & Travertine Identity",
    discipline: "Brand Identity",
    deliverables: "Brand Identity Design & Print Collateral",
    caption:
      "Blind-embossed cotton cards, handmade paper swatch books, and brass accents grounded on midnight-navy linen.",
    src: "/images/editorial/brand-identity.jpg",
    alt: "Flat-lay of embossed cream cotton stationery cards, brass paperclip, and paper swatches on deep navy linen",
    aspectClass: "aspect-[4/3]",
    desktopSpanClass: "lg:col-span-7",
    tabletSpanClass: "md:col-span-2",
  },
  {
    id: "botanical-apothecary",
    title: "Travertine Botanical Study",
    discipline: "Beauty & Botanical",
    deliverables: "Packaging Direction & Still Life",
    caption:
      "Sculptural stone plinths and frosted amber glass forms lit with dappled late-afternoon shadow for clean-beauty storytelling.",
    src: "/images/editorial/beauty-botanical.jpg",
    alt: "Frosted amber glass dropper bottles on carved travertine stone pedestals with dried botanical stems",
    aspectClass: "aspect-[4/3]",
    desktopSpanClass: "lg:col-span-6",
    tabletSpanClass: "md:col-span-2",
  },
  {
    id: "tortoiseshell-craft",
    title: "Optical & Leather Craft",
    discipline: "Jewellery & Objects",
    deliverables: "Product Art Direction & Visual Identity",
    caption:
      "Material honesty study pairing hand-finished tortoiseshell frames and brushed brass with stitched cognac leather.",
    src: "/images/editorial/accessories-eyewear.jpg",
    alt: "Tortoiseshell optical frames and stitched cognac leather loafer resting on warm porous travertine stone",
    aspectClass: "aspect-[3/4]",
    desktopSpanClass: "lg:col-span-3",
    tabletSpanClass: "md:col-span-1",
  },
  {
    id: "atelier-contact-sheets",
    title: "Atelier Curation & Tone",
    discipline: "Brand Identity",
    deliverables: "Tone Of Voice & Creative Direction",
    caption:
      "Inside the creative review table: tactile textile swatches, medium-format contact sheets, and cohesive brand pacing.",
    src: "/images/editorial/creators-studio.jpg",
    alt: "Creative director and stylist reviewing fabric swatches and film contact sheets in a sunlit studio",
    aspectClass: "aspect-[3/4]",
    desktopSpanClass: "lg:col-span-3",
    tabletSpanClass: "md:col-span-1",
  },
  {
    id: "limewash-hospitality",
    title: "Archway Dining Sanctuary",
    discipline: "Lifestyle & Spaces",
    deliverables: "Spatial Identity & Editorial Photography",
    caption:
      "Warm limewash arches, linen drapery, and handmade stoneware ceramics captured to evoke unhurried hospitality.",
    src: "/images/editorial/decor-hospitality.jpg",
    alt: "Sunlit minimalist dining interior with limewash plaster arches, oak table, and ceramic tableware",
    aspectClass: "aspect-[16/10]",
    desktopSpanClass: "lg:col-span-7",
    tabletSpanClass: "md:col-span-2",
  },
  {
    id: "desert-resort-tailoring",
    title: "Limestone Resort Tailoring",
    discipline: "Campaign Direction",
    deliverables: "Menswear Styling & Location Shoot",
    caption:
      "Sun-washed botanical linen and terracotta tailoring framed against arid ridge lines for seasonal resort storytelling.",
    src: "/images/editorial/lifestyle-resort.jpg",
    alt: "Man in botanical linen shirt and terracotta trousers seated on limestone steps with desert hills behind",
    aspectClass: "aspect-[3/4]",
    desktopSpanClass: "lg:col-span-5",
    tabletSpanClass: "md:col-span-1",
  },
  {
    id: "roastery-ritual",
    title: "Morning Pour-Over Ritual",
    discipline: "Lifestyle & Spaces",
    deliverables: "Hospitality Visuals & Menu Design",
    caption:
      "Matte ceramic carafe, walnut grain, and brass tray composition designed for artisanal cafe and roastery storytelling.",
    src: "/images/editorial/food-roastery.jpg",
    alt: "Matte charcoal ceramic pour-over coffee carafe, cup, and sourdough pastry on a brass tray",
    aspectClass: "aspect-[4/3]",
    desktopSpanClass: "lg:col-span-4",
    tabletSpanClass: "md:col-span-1",
  },
  {
    id: "cobalt-studio-portrait",
    title: "Chromatic Beauty Study",
    discipline: "Campaign Direction",
    deliverables: "Portrait Direction & Editorial Retouching",
    caption:
      "Sculpted studio light contrasting cool cobalt tones against luminous skin texture for modern beauty campaigns.",
    src: "/images/editorial/portrait-editorial.jpg",
    alt: "Close-up editorial studio portrait with cool blue and warm key lighting",
    aspectClass: "aspect-[4/3]",
    desktopSpanClass: "lg:col-span-4",
    tabletSpanClass: "md:col-span-1",
  },
  {
    id: "pearl-velvet-detail",
    title: "Lustre & Clasp Archive",
    discipline: "Jewellery & Objects",
    deliverables: "Fine Jewellery Packaging & Macro",
    caption:
      "Intimate macro framing highlighting heirloom pearl lustre and sculpted pavé clasp detailing in deep burgundy velvet.",
    src: "/images/editorial/jewellery-macro.jpg",
    alt: "Pearl necklace with diamond floral clasp resting inside an open presentation box",
    aspectClass: "aspect-[4/3]",
    desktopSpanClass: "lg:col-span-4",
    tabletSpanClass: "md:col-span-1",
  },
];
