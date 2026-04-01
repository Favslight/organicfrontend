const CLOUD_NAME = 'dvw1xellc';
const UPLOAD_PRESET = 'organic_unassigned';

export const uploadImageToCloudinary = async (file: File): Promise<{ image_url: string; image_public_id: string }> => {
  const formData = new FormData();
  formData.append('file', file);
  formData.append('upload_preset', UPLOAD_PRESET);

  const response = await fetch(
    `https://api.cloudinary.com/v1_1/${CLOUD_NAME}/image/upload`,
    { method: 'POST', body: formData }
  );

  if (!response.ok) throw new Error('Upload failed');

  const data = await response.json();
  return {
    image_url: data.secure_url,
    image_public_id: data.public_id,
  };
};
