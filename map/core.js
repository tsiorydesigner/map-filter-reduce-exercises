function multiplyBy10 (array) {
    var doubled = array.map(function (num) {
        return num * 10;
    });
    return doubled;
}

function shiftRight (array) {
  if (!Array.isArray(array) || array.length === 0) return [];
  return [array[array.length - 1]].concat(array.slice(0, array.length - 1));
};

function onlyVowels (array) {
  var vowels = ['a','e','i','o','u'];
  return array.map(function(word) {
    return word.split('').filter(function(ch) {
      return vowels.indexOf(ch.toLowerCase()) !== -1;
    }).join('');
  });
};

function doubleMatrix (array) {
  return array.map(function(row) {
    return row.map(function(n) { return n * 2; });
  });
};

module.exports = {
  multiplyBy10: multiplyBy10,
  shiftRight: shiftRight,
  onlyVowels: onlyVowels,
  doubleMatrix: doubleMatrix
};