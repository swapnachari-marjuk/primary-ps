const findLergest = (nmbr) => {
  const leargNmbr = Math.max(...nmbr);
  return leargNmbr;
};

const result = findLergest([40, 23, 56, 45, 1, 0]);
console.log(result);
