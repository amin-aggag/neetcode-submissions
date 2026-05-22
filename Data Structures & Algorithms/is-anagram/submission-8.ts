class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {boolean}
     */
    isAnagram(s: string, t: string): boolean {
        if (s.length !== t.length) return false;
        let sortedS = s.split("").sort();
        let sortedT = t.split("").sort();
        return sortedS.join() === sortedT.join();
    }
}
