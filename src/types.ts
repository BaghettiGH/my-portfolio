export type ColorPair = readonly [string, string];

export interface Profile {
  name: string;
  age: string;
  role: string;
  bio: string;
  about: string;
  skills: string[];
  looking: string;
  colors: ColorPair;
  photo?: string;
}

export interface Project {
  name: string;
  year: string;
  role: string;
  blurb: string;
  tags: string[];
  colors: ColorPair;
  url?: string;
  image?: string;
}