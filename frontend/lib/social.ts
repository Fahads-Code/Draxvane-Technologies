/** Public profiles used by both the footer and the Organization schema. */
export const socialProfiles = [
  {
    name: "Facebook",
    url: "https://www.facebook.com/people/Draxvane-Technologies/61596617620192/",
  },
  { name: "LinkedIn", url: "https://www.linkedin.com/company/draxvane" },
  { name: "Instagram", url: "https://www.instagram.com/draxvanetech/" },
] as const;

export type SocialProfile = (typeof socialProfiles)[number];
