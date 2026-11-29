class Solution {
    /**
     * @param {number[]} nums1
     * @param {number} m
     * @param {number[]} nums2
     * @param {number} n
     * @return {void} Do not return anything, modify nums1 in-place instead.
     */
    merge(nums1, m, nums2, n) {
        let left = m - 1,
            right = n - 1,
            insertAt = nums1.length - 1;

        while (left >= 0 && right >= 0) {
            if (nums1[left] < nums2[right]) {
                nums1[insertAt--] = nums2[right--];
            } else {
                nums1[insertAt--] = nums1[left--];
            }
        }

        while (left >= 0) {
            nums1[insertAt--] = nums1[left--];
        }

        while (right >= 0) {
            nums1[insertAt--] = nums2[right--];
        }
    }
}
