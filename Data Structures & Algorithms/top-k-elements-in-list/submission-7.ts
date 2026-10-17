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
        // Turn the map into an array and sort it in descending order based on the numbers' frequencies (not the numbers themselves obviously, any number can have a super high frequency)
        const map_array = Array.from(map).sort((a, b) => b[1] - a[1]);
        // Return the first k elements in the above array (I misunderstood the spec before doing this and my code was way more complicated!)
        return map_array.map((map_array_item)=>map_array_item[0]).slice(0, k);
    }
}
