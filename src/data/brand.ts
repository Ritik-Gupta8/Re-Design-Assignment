export interface NavItem {
  label: string;
  href: string;
  implemented: boolean;
  note?: string;
}

export const BRAND_INFO = {
  name: "Cultre Boat",
  tagline: "Decoding Branding & Digital Storytelling",
  location: "Green Park, New Delhi",
  address: "First Floor, U-3A, Green Park Main, New Delhi 110016",
  originalSiteUrl: "https://cultreboat.com/",
  email: "sanya@cultreboat.com",
} as const;

export const PRIMARY_NAV: NavItem[] = [
  {
    label: "Design",
    href: "/design",
    implemented: true,
  },
  {
    label: "PR",
    href: "https://cultreboat.com/",
    implemented: false,
    note: "External link to original Cultre Boat site (not part of this two-page redesign)",
  },
  {
    label: "Social",
    href: "/social",
    implemented: true,
  },
];

export const SECONDARY_NAV: NavItem[] = [
  {
    label: "About",
    href: "https://cultreboat.com/",
    implemented: false,
    note: "External link to original Cultre Boat site (not part of this two-page redesign)",
  },
  {
    label: "Contact",
    href: "https://cultreboat.com/",
    implemented: false,
    note: "External link to original Cultre Boat site (not part of this two-page redesign)",
  },
];

/**
 * Verified from the Cultre Boat menu recording: Facebook, Instagram, and LinkedIn
 * appear in the agency menu footer. Because exact profile handles were not retrievable
 * without live DOM access, links route to the official Cultre Boat portal.
 */
export const SOCIAL_CHANNELS = [
  { label: "Facebook", href: "https://cultreboat.com/" },
  { label: "Instagram", href: "https://cultreboat.com/" },
  { label: "LinkedIn", href: "https://cultreboat.com/" },
] as const;
