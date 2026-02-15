import { Artwork, Exhibition } from './types';

// INSTRUCTIONS:
// 1. Create a folder named "images" inside your "public" folder.
// 2. Place your 9 photo files there.
// 3. Rename them to match the filenames below (e.g., "1-charcoal-child.jpg"), 
//    OR update the 'imageUrl' fields below to match your actual filenames.

export const DEFAULT_ARTIST_IMAGE = '/images/artist.jpg';

export const ARTWORKS: Artwork[] = [
  {
    id: '1',
    title: 'TIA ANATRA',
    year: '2024',
    technique: 'Charcoal on Paper',
    dimensions: '100 x 140 cm',
    imageUrl: '/images/1.jpg',
    aspectRatio: 0.7,
    isForSale: true,
    price: 1500000,
    description: "Une œuvre puissante explorant les regards et les émotions, réalisée au fusain avec une précision photoréaliste."
  },
  {
    id: '2',
    title: 'THE COLLECTIVE',
    year: '2024',
    technique: 'Photography',
    dimensions: 'Variable dimensions',
    imageUrl: '/images/2.jpg',
    aspectRatio: 1.5,
  },
  {
    id: '3',
    title: 'CIRCLE OF LIFE',
    year: '2023',
    technique: 'Mural',
    dimensions: 'Site Specific',
    imageUrl: '/images/3.jpg',
    aspectRatio: 1.25,
  },
  {
    id: '4',
    title: 'ELDER',
    year: '2023',
    technique: 'Mural Detail',
    dimensions: 'Site Specific',
    imageUrl: '/images/4.jpg',
    aspectRatio: 0.72,
  },
  {
    id: '5',
    title: 'PROCESS: STANDING',
    year: '2022',
    technique: 'Artist Portrait',
    dimensions: '-',
    imageUrl: '/images/5.jpg',
    aspectRatio: 0.58,
  },
  {
    id: '6',
    title: 'PROCESS: SITTING',
    year: '2022',
    technique: 'Artist Portrait',
    dimensions: '-',
    imageUrl: '/images/6.jpg',
    aspectRatio: 1.25,
  },
  {
    id: '7',
    title: 'THE CREATOR',
    year: '2021',
    technique: 'Mural',
    dimensions: '4m x 6m',
    imageUrl: '/images/7.jpg',
    aspectRatio: 0.7,
  },
  {
    id: '8',
    title: 'CROWN',
    year: '2021',
    technique: 'Mural',
    dimensions: 'Site Specific',
    imageUrl: '/images/8.jpg',
    aspectRatio: 0.7,
  },
  {
    id: '9',
    title: 'THE GUIDE',
    year: '2021',
    technique: 'Artist Portrait',
    dimensions: '-',
    imageUrl: '/images/9.jpg',
    aspectRatio: 1.0,
  },
  {
    id: '10',
    title: 'VISION',
    year: '2021',
    technique: 'Charcoal',
    dimensions: '-',
    imageUrl: '/images/10.jpg',
    aspectRatio: 1.0,
  },
];

export const EXHIBITIONS: Exhibition[] = [
  { year: '2025', title: 'Street Artist', location: 'Festival d’Art Urbain (FAU)' },
  { year: '2025', title: 'Exposition BE-ART', location: 'Antananarivo' },
  { year: '2024', title: 'Portrait Mural', location: 'Alakamisy Ambohima' },
  { year: '2022', title: 'Murale', location: 'Ambohijatovo' },
];

export const ARTIST_STATEMENT_PARAGRAPHS = [
  "Lucas Sergio Andriananja, known as PONK, is a Madagascar-based airbrush multisurface painter exploring the boundaries of photorealism.",
  "Through hyper-realistic portraits and life scenes, his work exposes and reveals the realities of everyday life in Madagascar, inviting viewers to confront what is often unseen.",
  "PONK’s mission is to open eyes using precision, silence, and detail as a form of visual testimony."
];