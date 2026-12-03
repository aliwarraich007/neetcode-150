class Solution {
  /**
   * @param {number[]} nums
   * @return {boolean}
   */
  hasDuplicate(nums: number[]): boolean {
    const a = new Set();
    for (const n of nums) {
      if (a.has(n)) return true;
      else a.add(n);
    }
    return false;
  }
}
