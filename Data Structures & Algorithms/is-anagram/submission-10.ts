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
        return sortedS.every((letter, index) => letter === sortedT[index]);
        // This works as well but uses more memory
        // return sortedS.join() === sortedT.join();
    }
}
