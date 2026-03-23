export type ImageType = 'image' | 'sound';

export interface ImageMeta {
  id?: number | null;
  userguid: string;
  name: string;
  imagestring: string;
  type: ImageType;
  dateadded?: string;
}
