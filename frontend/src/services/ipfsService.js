const BACKEND_URL = import.meta.env.VITE_BACKEND_URL || "http://localhost:5000/api/v1";

/**
 * Upload asset bundle to Pinata via backend proxy
 */
export async function uploadAssetToIPFS(formData) {
  const res = await fetch(`${BACKEND_URL}/ipfs/upload`, {
    method: "POST",
    body: formData,
  });
  return res.json();
}
