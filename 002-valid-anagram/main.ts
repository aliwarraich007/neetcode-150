class Solution {
  /**
   * @param {string} s
   * @param {string} t
   * @return {boolean}
   */
  isAnagram(s: string, t: string): boolean {
    if (s.length !== t.length) return false;
    const frequency = new Map<string, number>();
    const tFrequency = new Map<string, number>();

    for (const w of s) {
      if (frequency.has(w)) {
        const counter = frequency.get(w) ?? 0;
        frequency.set(w, counter + 1);
      } else {
        frequency.set(w, 1);
      }
    }

    for (const w of t) {
      if (tFrequency.has(w)) {
        const counter = tFrequency.get(w) ?? 0;
        tFrequency.set(w, counter + 1);
      } else tFrequency.set(w, 1);
    }

    for (const r of frequency) {
      if (!tFrequency.has(r[0])) return false;
      const counterT = tFrequency.get(r[0]);
      const counterV = r[1];
      if (counterT !== counterV) return false;
    }

    return true;
  }
}

function main() {
  const solution = new Solution();
  console.log(solution.isAnagram("jar", "jam"));
}

main();
