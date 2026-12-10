/**
 * Local Secret Vault (localStorage + JSON backup)
 */
const STORAGE_KEY = "trustbid_secret_vault_v1";

export function saveBidSecret(entry) {
  const existing = getBidSecrets();
  existing.push(entry);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(existing));
}

export function getBidSecrets() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
  } catch {
    return [];
  }
}
