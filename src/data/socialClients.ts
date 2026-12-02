export type SocialCategory =
  | "All"
  | "Fashion"
  | "Accessories"
  | "Lifestyle"
  | "Beauty"
  | "Food"
  | "Decor/Home"
  | "Creators";

export interface ClientSlide {
  id: string;
  src: string;
  alt: string;
  caption: string;
}

export interface SocialClient {
  id: string;
  name: string;
  categories: Exclude<SocialCategory, "All">[];
  sectorNote: string;
  verifiedSource: "Screen recording" | "Cultre Boat index";
  slides: ClientSlide[];
}

export const SOCIAL_CATEGORIES: SocialCategory[] = [
  "All",
  "Fashion",
  "Accessories",
  "Lifestyle",
  "Beauty",
  "Food",
  "Decor/Home",
  "Creators",
];

const SECTOR_SLIDE_SETS: Record<
  Exclude<SocialCategory, "All">,
  Omit<ClientSlide, "id">[]
> = {
  Fashion: [
    {
      src: "/images/editorial/fashion-horizon.jpg",
      alt: "Editorial handloom couture campaign in golden meadow light",
      caption:
        "Representative fashion editorial frame — seasonal campaign storytelling & visual pacing.",
    },
    {
      src: "/images/editorial/couture-heritage.jpg",
      alt: "Couture bridal silhouette framed beside carved sandstone arches",
      caption:
        "Representative couture portrait — tonal texture and heritage architectural framing.",
    },
    {
      src: "/images/editorial/fashion-street.jpg",
      alt: "Contemporary fashion lookbook street editorial",
      caption:
        "Representative ready-to-wear lookbook frame — crisp urban campaign styling.",
    },
  ],
  Accessories: [
    {
      src: "/images/editorial/accessories-eyewear.jpg",
      alt: "Tortoiseshell optical frames and stitched leather footwear on travertine",
      caption:
        "Representative accessories study — tactile material contrast in natural daylight.",
    },
    {
      src: "/images/editorial/jewellery-campaign.jpg",
      alt: "Fine heritage emerald and polki jewellery editorial portrait",
      caption:
        "Representative fine jewellery frame — directional rim lighting for statement pieces.",
    },
    {
      src: "/images/editorial/jewellery-macro.jpg",
      alt: "Pearl strand necklace with floral diamond clasp in velvet box",
      caption:
        "Representative detail study — macro craftsmanship and luxury presentation.",
    },
  ],
  Lifestyle: [
    {
      src: "/images/editorial/lifestyle-resort.jpg",
      alt: "Menswear resort linen editorial set against sandstone hills",
      caption:
        "Representative lifestyle campaign — relaxed resort tailoring and warm atmospheric tone.",
    },
    {
      src: "/images/editorial/decor-hospitality.jpg",
      alt: "Sunlit architectural dining interior with limewash arches",
      caption:
        "Representative spatial lifestyle frame — architectural calm and material warmth.",
    },
    {
      src: "/images/editorial/lifestyle-flatlay.jpg",
      alt: "Monochrome café tabletop with sunglasses and iced coffee",
      caption:
        "Representative everyday editorial — candid film-grain lifestyle framing.",
    },
  ],
  Beauty: [
    {
      src: "/images/editorial/beauty-botanical.jpg",
      alt: "Amber glass skincare dropper bottles on carved travertine plinths",
      caption:
        "Representative beauty still life — botanical formulations and sunlit stone textures.",
    },
    {
      src: "/images/editorial/portrait-editorial.jpg",
      alt: "Close-up studio beauty portrait with luminous skin finish",
      caption:
        "Representative beauty portrait — clean skin texture and sculpted studio illumination.",
    },
    {
      src: "/images/editorial/brand-identity.jpg",
      alt: "Embossed cotton stationery and tactile packaging swatches",
      caption:
        "Representative packaging & print touchpoint — restrained luxury paper craft.",
    },
  ],
  Food: [
    {
      src: "/images/editorial/food-roastery.jpg",
      alt: "Specialty pour-over coffee carafe and sourdough pastry on brass tray",
      caption:
        "Representative culinary & beverage frame — morning light and artisanal plating.",
    },
    {
      src: "/images/editorial/decor-hospitality.jpg",
      alt: "Warm oak communal dining table with handmade ceramics",
      caption:
        "Representative dining space — tabletop curation and inviting hospitality mood.",
    },
    {
      src: "/images/editorial/coffee-minimal.jpg",
      alt: "Minimalist ceramic coffee cup by sunlit window",
      caption:
        "Representative café storytelling — quiet morning ritual composition.",
    },
  ],
  "Decor/Home": [
    {
      src: "/images/editorial/decor-hospitality.jpg",
      alt: "Sculptural limewash arches, linen drapery, and oak furniture",
      caption:
        "Representative interior & decor study — warm architectural plaster and natural oak.",
    },
    {
      src: "/images/editorial/brand-identity.jpg",
      alt: "Handmade paper, travertine slab, and textured linen material board",
      caption:
        "Representative material palette — curated stone, linen, and tactile surfaces.",
    },
    {
      src: "/images/editorial/beauty-botanical.jpg",
      alt: "Travertine plinths and dried botanical stems in warm shadow",
      caption:
        "Representative object styling — sculptural home accents in afternoon light.",
    },
  ],
  Creators: [
    {
      src: "/images/editorial/creators-studio.jpg",
      alt: "Creative directors reviewing film contact sheets and fabric swatches",
      caption:
        "Representative creator & editorial feature — behind-the-scenes studio curation.",
    },
    {
      src: "/images/editorial/fashion-street.jpg",
      alt: "Editorial talent portrait in tailored outerwear and sunglasses",
      caption:
        "Representative creator lookbook — personal style direction and visual narrative.",
    },
    {
      src: "/images/editorial/portrait-editorial.jpg",
      alt: "Expressive studio portrait with sculpted lighting",
      caption:
        "Representative talent portrait — minimalist framing focused on presence.",
    },
  ],
};

function buildClientSlides(
  clientId: string,
  primaryCategory: Exclude<SocialCategory, "All">
): ClientSlide[] {
  return SECTOR_SLIDE_SETS[primaryCategory].map((slide, index) => ({
    id: `${clientId}-slide-${index + 1}`,
    ...slide,
  }));
}

interface ClientSeed {
  name: string;
  categories: Exclude<SocialCategory, "All">[];
  sectorNote: string;
  verifiedSource: "Screen recording" | "Cultre Boat index";
}

const CLIENT_SEEDS: ClientSeed[] = [
  {
    name: "52 North Realty",
    categories: ["Lifestyle", "Decor/Home"],
    sectorNote: "Real Estate & Spatial Living",
    verifiedSource: "Screen recording",
  },
  {
    name: "Aashima Behl",
    categories: ["Fashion"],
    sectorNote: "Contemporary Indian Womenswear",
    verifiedSource: "Screen recording",
  },
  {
    name: "Amayra by Bagrecha Gems",
    categories: ["Accessories"],
    sectorNote: "Fine Gemstone Jewellery",
    verifiedSource: "Screen recording",
  },
  {
    name: "Amiraah",
    categories: ["Fashion"],
    sectorNote: "Bespoke Couture & Occasionwear",
    verifiedSource: "Screen recording",
  },
  {
    name: "Blister Hand",
    categories: ["Fashion", "Creators"],
    sectorNote: "Independent Creative Label",
    verifiedSource: "Screen recording",
  },
  {
    name: "Buta",
    categories: ["Fashion", "Decor/Home"],
    sectorNote: "Craft & Textile Heritage",
    verifiedSource: "Screen recording",
  },
  {
    name: "Dayal Opticals",
    categories: ["Accessories", "Lifestyle"],
    sectorNote: "Luxury Eyewear House",
    verifiedSource: "Screen recording",
  },
  {
    name: "Devans Coffee",
    categories: ["Food"],
    sectorNote: "Heritage Indian Coffee Roasters",
    verifiedSource: "Screen recording",
  },
  {
    name: "Dhartii",
    categories: ["Beauty"],
    sectorNote: "Botanical Wellness & Beauty",
    verifiedSource: "Screen recording",
  },
  {
    name: "Diviya Kapoor",
    categories: ["Fashion"],
    sectorNote: "Designer Apparel & Styling",
    verifiedSource: "Screen recording",
  },
  {
    name: "Dmodot",
    categories: ["Accessories", "Fashion"],
    sectorNote: "Handcrafted Leather Footwear",
    verifiedSource: "Screen recording",
  },
  {
    name: "Ebisu",
    categories: ["Food", "Lifestyle"],
    sectorNote: "Culinary & Dining Experience",
    verifiedSource: "Screen recording",
  },
  {
    name: "Everest Base Camp",
    categories: ["Lifestyle"],
    sectorNote: "Travel & Outdoor Lifestyle",
    verifiedSource: "Screen recording",
  },
  {
    name: "Fashionably Pernia",
    categories: ["Fashion", "Creators"],
    sectorNote: "Fashion Editorial & Talent",
    verifiedSource: "Screen recording",
  },
  {
    name: "Gaon Restaurants",
    categories: ["Food"],
    sectorNote: "Regional Hospitality & Dining",
    verifiedSource: "Screen recording",
  },
  {
    name: "Gazal Gupta",
    categories: ["Fashion"],
    sectorNote: "Luxury Bridal & Couture",
    verifiedSource: "Screen recording",
  },
  {
    name: "Gur Organics",
    categories: ["Beauty"],
    sectorNote: "Clean Skincare & Apothecary",
    verifiedSource: "Screen recording",
  },
  {
    name: "Healix",
    categories: ["Beauty"],
    sectorNote: "Modern Personal Care & Wellness",
    verifiedSource: "Screen recording",
  },
  {
    name: "Intiki",
    categories: ["Fashion", "Lifestyle"],
    sectorNote: "Contemporary Pret & Resort",
    verifiedSource: "Screen recording",
  },
  {
    name: "Kalista Studio",
    categories: ["Fashion"],
    sectorNote: "Festive Couture Atelier",
    verifiedSource: "Screen recording",
  },
  {
    name: "Kelby Huston",
    categories: ["Creators", "Lifestyle"],
    sectorNote: "Creative Talent & Storytelling",
    verifiedSource: "Screen recording",
  },
  {
    name: "Koe Beauty",
    categories: ["Beauty"],
    sectorNote: "Beauty & Skincare Label",
    verifiedSource: "Screen recording",
  },
  {
    name: "Kritika Dawar",
    categories: ["Fashion"],
    sectorNote: "Bespoke Womenswear Label",
    verifiedSource: "Screen recording",
  },
  {
    name: "Nidhika Shekhar",
    categories: ["Fashion"],
    sectorNote: "Contemporary Occasion Couture",
    verifiedSource: "Cultre Boat index",
  },
  {
    name: "Nupur Gulati",
    categories: ["Fashion"],
    sectorNote: "Indian Designer Studio",
    verifiedSource: "Cultre Boat index",
  },
  {
    name: "Okami",
    categories: ["Beauty"],
    sectorNote: "Skincare & Beauty Collective",
    verifiedSource: "Screen recording",
  },
  {
    name: "Picture Time",
    categories: ["Lifestyle"],
    sectorNote: "Experiential Entertainment",
    verifiedSource: "Cultre Boat index",
  },
  {
    name: "Sahibba K Anand",
    categories: ["Fashion"],
    sectorNote: "Couture & Bridal Wear",
    verifiedSource: "Cultre Boat index",
  },
  {
    name: "Sewtable Clothing",
    categories: ["Fashion"],
    sectorNote: "Artisanal Clothing Label",
    verifiedSource: "Cultre Boat index",
  },
  {
    name: "Shaadi Ka Ladoo",
    categories: ["Food", "Lifestyle"],
    sectorNote: "Celebration & Artisanal Sweets",
    verifiedSource: "Cultre Boat index",
  },
  {
    name: "Shakuntlam Xclusif",
    categories: ["Fashion"],
    sectorNote: "Heritage Sarees & Trousseau",
    verifiedSource: "Cultre Boat index",
  },
  {
    name: "Taruna Seth",
    categories: ["Beauty"],
    sectorNote: "Beauty & Aesthetic Care",
    verifiedSource: "Screen recording",
  },
  {
    name: "The Belgian Fries Co.",
    categories: ["Food"],
    sectorNote: "Gourmet QSR & Street Food",
    verifiedSource: "Cultre Boat index",
  },
  {
    name: "The Monk",
    categories: ["Food"],
    sectorNote: "Pan-Asian Dining",
    verifiedSource: "Cultre Boat index",
  },
  {
    name: "Vasansi Jaipur",
    categories: ["Fashion"],
    sectorNote: "Jaipur Heritage Couture",
    verifiedSource: "Cultre Boat index",
  },
  {
    name: "Zevar by Geeta",
    categories: ["Accessories"],
    sectorNote: "Heritage Fine Jewellery",
    verifiedSource: "Cultre Boat index",
  },
];

export const SOCIAL_CLIENTS: SocialClient[] = CLIENT_SEEDS.map((seed) => {
  const id = seed.name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
  return {
    id,
    ...seed,
    slides: buildClientSlides(id, seed.categories[0]),
  };
});
