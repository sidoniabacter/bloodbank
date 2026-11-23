// Shared prototype constants and helpers. One place to change labels or
// the storage key; every page that shows or saves the role reads this.

export const ROLE_LABELS = {
  donator: "Donator",
  pacient: "Pacient",
  apartinator: "Apartinator",
};

export const STORAGE_KEY = "bloodbank_role";

export function getSavedRole() {
  try {
    return window.localStorage.getItem(STORAGE_KEY);
  } catch {
    // localStorage unavailable: the prototype keeps working without it.
    return null;
  }
}

export function saveRole(role) {
  if (!ROLE_LABELS[role]) return;

  try {
    window.localStorage.setItem(STORAGE_KEY, role);
  } catch {
    // localStorage unavailable: the prototype keeps working without it.
  }
}
