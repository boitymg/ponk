export interface Artwork {
  id: string;
  title: string;
  year: string;
  technique: string;
  dimensions: string;
  imageUrl: string;
  aspectRatio: number; // width / height
}

export interface Exhibition {
  year: string;
  title: string;
  location: string;
}

export interface MenuItem {
  label: string;
  href: string;
}