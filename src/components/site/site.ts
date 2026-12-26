/** Single source for contact details and profile links used across the public site. */
export const site = {
  url: "https://asenra.in",
  email: "contact@asenra.in",
  phone: "+91-8956634577",
  phoneDisplay: "+91 89566 34577",
  whatsapp: "918956634577",
  region: "Maharashtra, India",
  socials: [
    { label: "LinkedIn", href: "https://www.linkedin.com/company/asenra/" },
    { label: "Instagram", href: "https://www.instagram.com/asenra.in/" },
    { label: "Facebook", href: "https://www.facebook.com/profile.php?id=61591989032518" },
  ],
} as const;

export const nav = [
  { label: "Work", href: "/#work" },
  { label: "Process", href: "/#process" },
  { label: "Features", href: "/#features" },
  { label: "Pricing", href: "/#pricing" },
  { label: "Care", href: "/#care" },
] as const;
