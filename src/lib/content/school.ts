/**
 * Approved school facts. Every value here is copied from the supplied
 * specification. Nothing in this file may be invented or embellished.
 */
export const school = {
  name: "Glorious Group of Schools",
  shortName: "Glorious",
  location: "Sixers, Kitengela, Kajiado County, Kenya",
  motto: "Education is the key for a better tomorrow.",
  slogan: "Excellence in Learning. Success for Life.",
  tagline: "Nurturing Bright Minds, Building Confident Futures.",
  welcomeLead: "Give Your Child a Brighter Tomorrow.",
  welcomeSub: "Your Child's Future Starts Here!",
  admissions: "Admissions Ongoing",
  admissionsCta: "Enquire Today",
  phones: ["0708255641", "0798313906"] as const,
  email: "gloriousgroupofschool001@gmail.com",
  // Single source of truth for the WhatsApp button and enquiry links.
  whatsapp: {
    number: "254708255641",
    message:
      "Hello, I would like to enquire about admission at Glorious Group of Schools.",
  },
  // TODO(school): replace with the school's exact Google Maps pin when available.
  // Until then we use the verified area name rather than inventing coordinates.
  mapQuery: "Sixers, Kitengela, Kenya",
  levels: [
    "Playgroup",
    "PP1",
    "PP2",
    "Grades 1–3 (Lower Primary)",
    "Grades 4–6 (Upper Primary)",
    "Grades 7–9 (Junior School)",
  ] as const,
  enrichment: {
    title: "Computer & German Lessons",
    audience: "Every learner from Grade 1 to Grade 9",
    description:
      "Computer lessons and German lessons are offered to all learners from Grade 1 to Grade 9, giving every child access to digital skills and an additional language.",
  },
  nutrition: {
    title: "Balanced Diet",
    description:
      "Glorious Group of Schools offers learners a balanced diet as part of caring for their health, energy and wellbeing throughout the school day.",
  },
  privacyNoticeStatus: "Draft for school review before launch",
} as const;

export const publicNav = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/academics", label: "Academics" },
  { href: "/facilities", label: "Facilities" },
  { href: "/school-life", label: "School Life" },
  { href: "/gallery", label: "Gallery" },
  { href: "/news", label: "News" },
  { href: "/contact", label: "Contact" },
] as const;

export const footerNav = [
  { href: "/admissions", label: "Admissions" },
  { href: "/school-meals", label: "Learner Wellbeing" },
  { href: "/privacy", label: "Privacy Notice" },
] as const;

export type PublicNavItem = (typeof publicNav)[number];
