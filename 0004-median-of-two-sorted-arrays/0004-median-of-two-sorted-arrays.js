/**
 * @param {number[]} nums1
 * @param {number[]} nums2
 * @return {number}
 */
var findMedianSortedArrays = function(nums1, nums2) {
     let newArr = [...nums1, ...nums2].sort((a, b) => a - b);
  let i = newArr.length / 2;
  if (Number.isInteger(i)) {
    return (newArr[i - 1] + newArr[i]) / 2;
  } else {
    return newArr[Math.floor(i)];
  }
};