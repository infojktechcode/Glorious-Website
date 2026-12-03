/**
 * Single source of truth for public navigation and the Academics dropdown.
 */
export interface NavItem {
  href: string;
  label: string;
  /** Names the dropdown owned by this item. */
  menu?: "academics";
}

export interface NavLink {
  href: string;
  label: string;
}

export interface NavDivider {
  divider: true;
}

export type AcademicsMenuItem = NavLink | NavDivider;

export function isNavDivider(item: AcademicsMenuItem): item is NavDivider {
  return "divider" in item;
}

/** Dropdown items in the order requested, with a separator before enrichment. */
export const academicsMenu: readonly AcademicsMenuItem[] = [
  { href: "/academics/playgroup", label: "Playgroup" },
  { href: "/academics/pre-primary", label: "Pre-Primary (PP1 & PP2)" },
  { href: "/academics/lower-primary", label: "Lower Primary (Grades 1-3)" },
  { href: "/academics/upper-primary", label: "Upper Primary (Grades 4-6)" },
  { href: "/academics/junior-school", label: "Junior School (Grades 7-9)" },
  { divider: true },
  { href: "/academics/computer-studies", label: "Computer lessons" },
  { href: "/academics/german-language", label: "German lessons" },
];

export const publicNav: readonly NavItem[] = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/academics", label: "Academics", menu: "academics" },
  { href: "/admissions", label: "Admissions" },
  { href: "/facilities", label: "Facilities" },
  { href: "/school-life", label: "School Life" },
  { href: "/gallery", label: "Gallery" },
  { href: "/news", label: "News" },
  { href: "/contact", label: "Contact" },
];
