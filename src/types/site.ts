export type NavItem = {
  label: string;
  href: string;
};

export type SiteLink = {
  label: string;
  href: string;
};

export type Fact = {
  label: string;
  value: string;
};

export type SkillGroup = {
  title: string;
  text: string;
};

export type WorkItem = {
  title: string;
  category: string;
  summary: string;
  detail: string;
  stack: readonly string[];
  repository: string;
  live?: string;
};

export type SiteProfile = {
  name: string;
  role: string;
  headline: string;
  summary: string;
  locale: "tr";
  navigation: readonly NavItem[];
  links: readonly SiteLink[];
  about: {
    title: string;
    paragraphs: readonly string[];
    facts: readonly Fact[];
  };
  skills: {
    title: string;
    lead: string;
    groups: readonly SkillGroup[];
  };
  work: {
    title: string;
    lead: string;
    empty: string;
    items: readonly WorkItem[];
  };
  contact: {
    title: string;
    text: string;
    email: string;
  };
};
