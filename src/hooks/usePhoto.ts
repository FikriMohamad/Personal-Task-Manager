import { Camera, CameraResultType, CameraSource } from '@capacitor/camera';

export const usePhoto = () => {
  const takePhoto = async () => {
    const photo = await Camera.getPhoto({
      resultType: CameraResultType.Uri,
      source: CameraSource.Prompt, // Bisa milih Kamera atau Galeri
      quality: 100
    });
    return photo.webPath;
  };

  return { takePhoto };
};