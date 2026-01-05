
export enum MarketingMedium {
  MUG = 'Coffee Mug',
  BILLBOARD = 'City Billboard',
  TSHIRT = 'Cotton T-Shirt',
  POSTER = 'Minimalist Poster',
  IPHONE = 'iPhone Mockup'
}

export interface GeneratedAsset {
  id: string;
  medium: MarketingMedium;
  imageUrl: string;
  caption?: string;
  hashtags?: string[];
  loading: boolean;
  error?: string;
}

export interface ProductState {
  originalImage: string | null;
  editedImage: string | null;
  assets: GeneratedAsset[];
}
