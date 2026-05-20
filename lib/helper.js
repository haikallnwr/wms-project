export function capitalize(text) {
  if (!text) return "";
  return text.charAt(0).toUpperCase() + text.slice(1).toLowerCase();
}

export function firstTwoName(fullName) {
  if (!fullName) return "";
  return fullName.trim().split(/\s+/).slice(0, 2).join(" ");
}

export function formatDate(dateStr, includeTime = false) {
  if (!dateStr) return "";
  const date = new Date(dateStr);

  const options = {
    day: "numeric",
    month: "short",
    year: "numeric",
  };

  if (includeTime) {
    options.hour = "2-digit";
    options.minute = "2-digit";
  }

  return date.toLocaleString("id-ID", options);
}

