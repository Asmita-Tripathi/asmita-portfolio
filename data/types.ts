export type Project = {
  number: string;
  title: string;
  category: string;
  description: string;
  metrics: string[];
  tags: string[];
  link: { href: string; label: "Live demo" | "GitHub" };
};

export type Role = {
  company: string;
  role: string;
  dates: string;
  stack: string[];
  summary: string[];
  highlights?: { value: string; label: string }[];
};

export type Stat = { value: string; label: string };

export type Publication = {
  title: string;
  venue: string;
  date: string;
  description: string;
  authors: string[];
  topics: string[];
  stats: Stat[];
  paperHref: string;
};

export type Certification = {
  title: string;
  issuer: string;
  date: string;
  year: string;
  description: string;
  href: string;
};
