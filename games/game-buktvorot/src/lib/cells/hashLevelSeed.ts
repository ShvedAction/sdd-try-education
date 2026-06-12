export function hashLevelSeed(levelSeed: number, domain: string, tryIndex: number): number {
  let hash = levelSeed | 0;
  for (let i = 0; i < domain.length; i++) {
    hash = (Math.imul(hash, 31) + domain.charCodeAt(i)) | 0;
  }
  return (Math.imul(hash, 31) + tryIndex) >>> 0;
}
