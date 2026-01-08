const countVowels = (str) => {
  const splitedStr = str.split("");
  let vowelsSum = 0;

  for (let letter of splitedStr) {
    const vowels = ["a", "e", "i", "o", "u"];
    if (vowels.includes(letter)) {
      vowelsSum++;
    }
  }

  return vowelsSum;
};

const result = countVowels("");
console.log(result);
