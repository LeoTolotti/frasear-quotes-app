/**
 * Picks a random index in [0, length), different from `exclude` when there
 * is more than one option. `random` is injectable for tests.
 */
export function pickIndex(
  length: number,
  exclude: number | null = null,
  random: () => number = Math.random,
): number {
  if (length <= 0) throw new Error('Cannot pick from an empty list');
  if (length === 1) return 0;

  const index = Math.floor(random() * (length - (exclude === null ? 0 : 1)));
  // Skip over the excluded index so every other option stays equally likely
  return exclude !== null && index >= exclude ? index + 1 : index;
}
