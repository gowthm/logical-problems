/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number[]}
 */
var simulateArray = function (nums, k) {
    let current = [...nums]

    for (let step = 0; step < k; step++) {
        const next = []
        for (let i = 0; i < current.length; i++) {
            let tempNum = current[i];
            if (i > 0 && current[i] > current[i - 1]) {
                tempNum += 1
            }
            if (i < current.length && current[i] <= current[i + 1]) {
                tempNum -= 1
            }
            next.push(tempNum)
        }
        current = next
    }
    return current
};


let nums = [3, 1, 2, 4, 2], k = 1
console.log(simulateArray(nums, k))

// Example 1:

// Input: nums = [3,1,2,4,2], k = 1

// Output: [3,0,2,5,2]

// Example 2:

// Input: nums = [1,1,2,2], k = 2

// Output: [-1,-1,2,2]