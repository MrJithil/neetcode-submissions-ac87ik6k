class Solution {
    /**
     * @param {number[]} nums
     * @return {void} Do not return anything, modify nums in-place instead.
     */
    sortColors(nums) {
        let start = 0,
            mid = 0,
            end = nums.length - 1;

        while (mid <= end) {
            if (nums[mid] === 0) {
                [nums[start], nums[mid]] = [nums[mid], nums[start]];
                start++;
                mid++;
            } else if (nums[mid] === 1) {
                mid++;
            } else {
                [nums[mid], nums[end]] = [nums[end], nums[mid]];
                end--;
            }
        }
    }
}
