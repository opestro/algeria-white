import * as ImagePicker from 'expo-image-picker';
import type { Photo } from './data';

const opts: ImagePicker.ImagePickerOptions = { mediaTypes: ['images'], quality: 0.7 };

/** Returns the photo, null if the person cancelled, or a message to show when the camera can't be used. */
export async function getPhoto(from: 'camera' | 'library'): Promise<Photo | null | string> {
  try {
    if (from === 'camera' && !(await ImagePicker.requestCameraPermissionsAsync()).granted) return 'Allow the camera in Settings, or choose a photo';
    const r = await (from === 'camera' ? ImagePicker.launchCameraAsync(opts) : ImagePicker.launchImageLibraryAsync(opts));
    return r.canceled ? null : { uri: r.assets[0].uri };
  } catch {
    return from === 'camera' ? 'No camera here. Choose a photo instead' : 'That photo could not be opened. Try another one';
  }
}
