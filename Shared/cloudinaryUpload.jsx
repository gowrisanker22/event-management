import axios from "axios";

const CLOUD_NAME = "dmh9ggqnk";
const UPLOAD_PRESET = "my_present";

export const uploadImageToCloudinary = async (imageUri) => {
  try {
    const fileName = imageUri.split("/").pop();
    const uniqueFileName = `${Date.now()}_${Math.floor(
      Math.random() * 1000
    )}_${fileName}`;
    const data = new FormData();
    data.append("file", {
      uri: imageUri,
      type: "image/jpeg",
      name: uniqueFileName,
    });
    data.append("upload_preset", UPLOAD_PRESET);
    const CLOUDINARY_URL = `https://api.cloudinary.com/v1_1/${CLOUD_NAME}/image/upload`;
    const response = await axios.post(CLOUDINARY_URL, data, {
      headers: { "Content-Type": "multipart/form-data" },
    });
    return response.data.secure_url;
  } catch (error) {
    console.error("Cloudinary Upload Error:", error);
    return null;
  } 
};
