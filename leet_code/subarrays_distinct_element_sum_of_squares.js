/**
 * @param {number[]} nums
 * @return {number}
 */
var sumCounts = function(nums) {
    let overAll = 0;

    for (let i=0; i<nums.length; i++) {
        let set = new Set()
        for (let j=i; j<nums.length; j++) {
            set.add(nums[j])
            let count = set.size;
            overAll += count * count;
        }
    }
    return overAll
};

let nums = [1, 2, 1]
console.log(sumCounts(nums))


// Example 1:

// Input: nums = [1,2,1]
// Output: 15
// Explanation: Six possible subarrays are:
// [1]: 1 distinct value
// [2]: 1 distinct value
// [1]: 1 distinct value
// [1,2]: 2 distinct values
// [2,1]: 2 distinct values
// [1,2,1]: 2 distinct values
// The sum of the squares of the distinct counts in all subarrays is equal to 12 + 12 + 12 + 22 + 22 + 22 = 15.


// Example 2:

// Input: nums = [1,1]
// Output: 3
// Explanation: Three possible subarrays are:
// [1]: 1 distinct value
// [1]: 1 distinct value
// [1,1]: 1 distinct value
// The sum of the squares of the distinct counts in all subarrays is equal to 12 + 12 + 12 = 3.