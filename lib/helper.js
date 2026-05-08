export function capitalize(text) {
  if (!text) return "";
  return text.charAt(0).toUpperCase() + text.slice(1).toLowerCase();
}

export function firstTwoName(fullName) {
  if (!fullName) return "";
  return fullName.trim().split(/\s+/).slice(0, 2).join(" ");
}
