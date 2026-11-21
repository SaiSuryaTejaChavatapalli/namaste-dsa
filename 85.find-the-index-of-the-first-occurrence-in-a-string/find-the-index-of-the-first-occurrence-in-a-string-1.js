/**
 * @param {string} haystack
 * @param {string} needle
 * @return {number}
 */
var strStr = function (haystack, needle) {
  // Sliding window
  let hLength = haystack.length;
  let nLength = needle.length;

  for (let i = 0; i <= hLength - nLength; i++) {
    let str = "";
    for (let j = i; j < i + nLength; j++) {
      str += haystack[j];
    }

    if (str == needle) return i;
  }

  return -1;
};
