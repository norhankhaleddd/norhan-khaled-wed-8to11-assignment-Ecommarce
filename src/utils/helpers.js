// Small helper functions used in many pages

export function isValidEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

// Egyptian mobile number, example: 01012345678
export function isValidEgyptPhone(value) {
  return /^01[0125][0-9]{8}$/.test(value);
}

// Show only the first few words of a long title
export function shortTitle(title, words) {
  if (!title) return "";
  return title.split(" ").slice(0, words).join(" ");
}

export function formatPrice(price) {
  return Number(price || 0).toLocaleString("en-US") + " EGP";
}

// Read the data inside a JWT token (name, id, exp ...)
export function decodeToken(token) {
  try {
    const payload = token.split(".")[1];
    const base64 = payload.replace(/-/g, "+").replace(/_/g, "/");
    return JSON.parse(atob(base64));
  } catch (error) {
    return null;
  }
}
