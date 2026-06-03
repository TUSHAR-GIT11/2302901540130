// priority order: Placement > Result > Event
export const priorityMap = {
  Placement: 3,
  Result: 2,
  Event: 1,
};

export function sortByPriority(list) {
  return [...list].sort(
    (a, b) => (priorityMap[b.Type] || 0) - (priorityMap[a.Type] || 0)
  );
}

export function getTopN(list, n = 10) {
  return sortByPriority(list).slice(0, n);
}
