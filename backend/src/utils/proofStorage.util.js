import { uploadToCloudinary } from "./cloudinaryStorage.util.js";

export const uploadProofFile = async (file) => {
  const { url, publicId } = await uploadToCloudinary(file, "placement-proofs");
  return {
    proofUrl: url,
    proofPublicId: publicId,
  };
};
