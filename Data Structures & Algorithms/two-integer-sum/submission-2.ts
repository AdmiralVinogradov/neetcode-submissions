class Solution {
    twoSum(nums: number[], target: number): number[] {
        for(let i = 0; i < nums.length; i++) {
            for(let j = i; j < nums.length; j++) {
                if(j <= i) continue
                if(nums[i] + nums[j] === target) {
                    return i < j ? [i, j] : [j,i]
                }
            }
        }
    }
}
