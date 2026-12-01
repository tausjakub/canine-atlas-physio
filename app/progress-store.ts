// Small device-local lists behind "My progress" (app/progress.tsx), kept in
// their own module so the simulations can record progress without pulling in
// the progress page.
export const simsStudiedKey = 'canine-atlas-sims-v1';
export const conditionsReadKey = 'canine-atlas-conditions-v1';

/** The stored list for a key (empty when storage is missing or invalid). */
export function recall(key: string): string[] {
  try {
    const list: unknown = JSON.parse(localStorage.getItem(key) || '[]');
    return Array.isArray(list)
      ? list.filter((x): x is string => typeof x === 'string')
      : [];
  } catch {
    return [];
  }
}

/** Add (or with on = false remove) an id; returns the new list. */
export function remember(key: string, id: string, on = true) {
  const list = recall(key),
    next = on ? [...new Set([...list, id])] : list.filter((x) => x !== id);
  try {
    localStorage.setItem(key, JSON.stringify(next));
  } catch {}
  return next;
}
