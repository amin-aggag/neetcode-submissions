class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {number[]}
     */
    topKFrequent(nums: number[], k: number): number[] {
        const map: Map<number, number> = new Map();
        // First for loop: going through and adding every number's  
        // frequency to the map
        for (let i = 0; i < nums.length; i++) {
            const map_item = map.get(nums[i]);
            if (map_item !== undefined) {
                const previous_amount = map_item;
                map.set(nums[i], previous_amount + 1);
            } else {
                map.set(nums[i], 1);
            }
        }
        // Second for loop: going through the map and finding the number with the highest frequency
        // This Map below is used as a way to keep track of how many "levels" of frequencies have been found. If it is more than k at any given time, the for loop below stops and the array is returned.
        const map_array = Array.from(map).sort((a, b) => b[1] - a[1]);
        return map_array.map((map_array_item)=>map_array_item[0]).slice(0, k);
    }
}
