import { environment } from '../../../environments/environment';
import { MediaSelection } from './media-picker.component';

/** Joins the API media base URL with a stored relative path. */
export function mediaUrl(path: string | null | undefined): string | null {
  if (!path) return null;
  if (/^https?:\/\//i.test(path)) return path;
  return environment.mediaUrl.replace(/\/+$/, '') + '/' + path.replace(/^\/+/, '');
}

/**
 * Adds the chosen media (image OR video) to the request.
 * When editing, the previously saved media is marked for removal so the item
 * ends up with only the new one.
 */
export function appendMedia(
  formData: FormData,
  selection: MediaSelection | null,
  existing?: { imagePaths?: string[] | null; videoPath?: string | null }
) {
  if (!selection?.file) return;

  const oldImages = existing?.imagePaths ?? [];

  if (selection.kind === 'image') {
    formData.append('imageFiles', selection.file);
  } else {
    formData.append('videoFile', selection.file);
  }

  // Either way the old images are replaced.
  oldImages.forEach(path => formData.append('ImagesToDelete', path));

  // Switching from video to image: ask the API to drop the old video.
  if (selection.kind === 'image' && existing?.videoPath) {
    formData.append('DeleteVideo', 'true');
  }
}
