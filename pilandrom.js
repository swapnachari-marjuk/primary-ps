const findPilandrom = (str) => {
  const lowerStr = str.toLowerCase();
  const revertedStr = lowerStr.split("").reverse().join("");
  return revertedStr === lowerStr;
};

const result = findPilandrom("Mom");
console.log(result);
