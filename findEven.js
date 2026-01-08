const findEven = (nmbrs) => {
  const even = [];
  const isEven = nmbrs.map((nmbr) => {
    if (nmbr % 2 === 0) even.push(nmbr);
  });

  return even;
};

const arr = [3, 5, 7, 8, 54];
const result = findEven(arr);
console.log(result);
