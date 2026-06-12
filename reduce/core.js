function sum (array) {
  return array.reduce(function(acc, n) { return acc + n; }, 0);
};

function productAll (array) {
  return array.reduce(function(acc, row) {
    return acc * row.reduce(function(a, b) { return a * b; }, 1);
  }, 1);
};

function objectify (array) {
  return array.reduce(function(acc, pair) {
    acc[pair[0]] = pair[1];
    return acc;
  }, {});
};

function luckyNumbers (array) {
  if (!array || array.length === 0) return 'Your lucky numbers are:';
  if (array.length === 1) return 'Your lucky numbers are: ' + array[0];
  if (array.length === 2) return 'Your lucky numbers are: ' + array[0] + ' and ' + array[1];
  return 'Your lucky numbers are: ' + array.slice(0, -1).join(', ') + ', and ' + array[array.length - 1];
};

module.exports = {
  sum: sum,
  productAll: productAll,
  objectify: objectify,
  luckyNumbers: luckyNumbers
};