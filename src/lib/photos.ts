export type Photo = { name: string; width: number; height: number };

/** 사진첩 순서. 원본은 public/img/{name}.jpg, 썸네일은 public/img/t/{name}.jpg */
export const PHOTOS: Photo[] = [
  { name: 'p01', width: 1400, height: 788 },
  { name: 'p02', width: 1400, height: 788 },
  { name: 'p03', width: 800, height: 1200 },
  { name: 'p04', width: 800, height: 1200 },
  { name: 'p05', width: 1200, height: 800 },
  { name: 'p06', width: 1200, height: 800 },
  { name: 'p07', width: 800, height: 1200 },
  { name: 'p08', width: 800, height: 1200 },
  { name: 'p09', width: 1200, height: 800 },
  { name: 'p10', width: 1200, height: 800 },
  { name: 'p11', width: 1200, height: 800 },
  { name: 'p12', width: 800, height: 1200 },
  { name: 'p13', width: 800, height: 1200 },
  { name: 'p14', width: 800, height: 1200 },
  { name: 'p15', width: 1200, height: 800 },
  { name: 'p16', width: 800, height: 1200 },
  { name: 'p16-2', width: 800, height: 1200 },
  { name: 'p17', width: 800, height: 1200 },
  { name: 'p18', width: 800, height: 1200 },
  { name: 'p19', width: 800, height: 1200 },
  { name: 'p20', width: 800, height: 1200 },
];

export const photoSrc = (photo: Photo) => `/img/${photo.name}.jpg`;
export const thumbSrc = (photo: Photo) => `/img/t/${photo.name}.jpg`;
