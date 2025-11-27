export interface SectionData {
  id: string;
  title: string;
  subtitle?: string;
  content: string[];
  points?: { title: string; desc: string }[];
  imageType: 'tree' | 'book' | 'people' | 'classroom' | 'abstract' | 'qrcode';
  alignment: 'left' | 'right' | 'center';
}

export enum ThemeColor {
  AppleRed = '#D32F2F',
  LeafGreen = '#388E3C',
  WoodBrown = '#795548',
  TextDark = '#1C1917',
  BgCream = '#FAFAF9',
}