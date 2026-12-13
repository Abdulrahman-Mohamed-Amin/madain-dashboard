export interface News {
  id: number;
  arTitle: string;
  arDescription: string;
  enTitle: string;
  enDescription: string;
  videoPath?: string | null;
  imagePaths: string[];
  date: string;
}
