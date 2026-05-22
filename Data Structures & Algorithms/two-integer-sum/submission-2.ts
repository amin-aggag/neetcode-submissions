class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number[]}
     */
    twoSum(nums: number[], target: number): number[] {
        const indicesArr = [];

        for (let currIndex = 0; currIndex < nums.length; currIndex++) {
            // currentNum = 4
            const currentNum = nums[currIndex];
            // map.set(4, 1)
            if (currIndex !== 0) {
                const complementNum = target - currentNum;
                const complementNumIndex: number | undefined = indicesArr[complementNum];
                if (complementNumIndex !== undefined  && complementNumIndex !== currIndex) {
                    return [Math.min(complementNumIndex, currIndex), Math.max(complementNumIndex, currIndex)];
                }
            }
            indicesArr[currentNum] = currIndex;
        }

        // good idea
        return [];
    }
}
