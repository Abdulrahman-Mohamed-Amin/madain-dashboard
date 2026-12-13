export interface Service {
  id: number;
  arTitle: string;
  arDescription: string;
  enTitle: string;
  enDescription: string;
  videoPath?: string | null;
  imagePaths: string[];
}
