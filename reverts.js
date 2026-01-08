const revertStr = (str = "") => {
  const revertedStr = str.split("").reverse().join("")
  return revertedStr;
};

const result = revertStr("abdullah")
console.log(result);
