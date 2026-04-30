export interface Logo {
  name: string;
  src: string;
  width?: number;
}

export interface CustomerStory {
  logo: string;
  name: string;
  description: string;
  href: string;
}

export interface ShowcaseCard {
  title: string;
  href: string;
  image: string;
  logoSrc?: string;
  logoLabel?: string;
  category: "creative" | "agents";
  span?: 1 | 2;
}

export interface BlogPost {
  title: string;
  category: string;
  date: string;
  image: string;
  href: string;
}

export interface Model {
  name: string;
  description: string;
  date: string;
  active?: boolean;
}

export interface ApiTile {
  title: string;
  href: string;
  description: string;
  badge?: string;
  metric?: string;
  visual: "code" | "scribe" | "music" | "tts";
}
