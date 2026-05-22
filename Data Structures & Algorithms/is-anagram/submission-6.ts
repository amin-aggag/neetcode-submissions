class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {boolean}
     */
    isAnagram(s: string, t: string): boolean {
        
        let sIsAnagramOfT = Solution.prototype.isAnagramSofT(s, t);
        let tIsAnagramOfS = Solution.prototype.isAnagramSofT(t, s);

        return sIsAnagramOfT && tIsAnagramOfS;
    }

    isAnagramSofT(s: string, t: string): boolean {
        type letterFreq = {
            letter: string,
            frequency: number
        };

        let sLettersFreqMap: Map<string, letterFreq> = new Map();
        let setOfSLetters = new Set(s);
        // Finding each unique letter in S and their frequencies
        setOfSLetters.forEach((letter) => {
            let frequency: number = 0;
            for (let i = 0; i < s.length; i++) {
                if (s[i] === letter) frequency++;
            }
            sLettersFreqMap.set(letter, {
                letter,
                frequency
            });
        });

        let tLettersFreqMap: Map<string, letterFreq> = new Map();
        let setOfTLetters = new Set(t);
        // Finding each unique letter in T and their frequencies
        setOfTLetters.forEach((letter) => {
            let frequency: number = 0;
            for (let i = 0; i < s.length; i++) {
                if (t[i] === letter) frequency++;
            }
            tLettersFreqMap.set(letter, {
                letter,
                frequency
            });
        });

        let sIsAnagramOfT = true;
        sLettersFreqMap.forEach((sLetterInfo)=> {
            if (!setOfTLetters.has(sLetterInfo.letter)) {
                sIsAnagramOfT = false;
                return;
            }
            if (tLettersFreqMap.get(sLetterInfo.letter).frequency !== sLetterInfo.frequency) {
                sIsAnagramOfT = false;
                return;
            }
        });

        return sIsAnagramOfT;
    }
}
