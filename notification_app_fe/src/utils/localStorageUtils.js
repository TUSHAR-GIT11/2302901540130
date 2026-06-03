const PREFIX = "viewed_";

export function markAsViewed(id) {
  localStorage.setItem(PREFIX + id, "true");
}

export function isViewed(id) {
  return localStorage.getItem(PREFIX + id) === "true";
}

// returns only notifications that haven't been opened
export function filterUnread(notifications) {
  return notifications.filter((n) => !isViewed(n.ID));
}
