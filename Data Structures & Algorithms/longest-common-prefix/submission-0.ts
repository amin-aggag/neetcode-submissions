class Solution {
    /**
     * @param {string[]} strs
     * @return {string}
     */
    longestCommonPrefix(strs: string[]): string {
        if (strs === undefined || strs.length === 0) return "";

        let commonPrefix = "";

        let largestStrSize = 0;
        strs.forEach((str)=> {
            if (str.length > largestStrSize) largestStrSize = str.length;
        });

        for (let i = 0; i < largestStrSize; i++) {
            const ithLetterOf1stStr = strs[0].charAt(i);
            console.log("ithLetterOf1stStr =", ithLetterOf1stStr);

            for (let j = 1; j < strs.length; j++) {
                // Current string is shorter than what the current letter index
                if (i > strs[j].length - 1) return commonPrefix;

                const strLetter = strs[j].charAt(i);
                console.log("strLetter =", strLetter);
                if (strLetter !== ithLetterOf1stStr) return commonPrefix;
            }

            commonPrefix = `${commonPrefix}${ithLetterOf1stStr}`;
            console.log("commonPrefix =", commonPrefix);
        }

        return commonPrefix;
    }
}
