function onlyEven (array) {
	function isEven(number) {
		return number % 2 == 0;
	}
	var filtered = array.filter(isEven);
	return filtered;
}

function onlyOneWord (array) {
		function hasNoWhiteSpace(s) {
				return s.indexOf(' ') === -1;
		}
		var filtered = array.filter(hasNoWhiteSpace);
	return filtered;
}

function positiveRowsOnly (array) {
	return array.filter(function(row) {
		return row.every(function(n) { return n > 0; });
	});
};

function allSameVowels (array) {
	return array.filter(function(word) {
		var matches = word.match(/[aeiou]/gi);
		if (!matches) return false;
		var first = matches[0].toLowerCase();
		return matches.every(function(v) { return v.toLowerCase() === first; });
	});
};

module.exports = {
  onlyEven: onlyEven,
  onlyOneWord: onlyOneWord,
  positiveRowsOnly: positiveRowsOnly,
  allSameVowels: allSameVowels
};