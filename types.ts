
export interface Compressor {
  model: string;
  code: string;
  hp: string;
  application: string;
  gas: string;
  brand: string;
}

export interface GasInfo {
  color: string;
  glow: string;
  dim: string;
  icon: string;
}

export type BrandType = 'All' | 'Danfoss' | 'Embraco' | 'GMCC' | 'Jiaxipera' | 'ACC (Cubigel)' | 'Copeland';
export type GasFilterType = 'All' | 'R600A' | 'R134A' | 'R290' | 'R404A/R507' | 'R452A' | 'R407C' | 'R410A' | 'R32' | 'R448A/R449A';
