const removeDuplicate = (nmbrs) => {
  const removedArr = [];

  for (let nmbr of nmbrs) {
    if (!removedArr.includes(nmbr)) {
      removedArr.push(nmbr);
    }
  }

  return removedArr;
};

const arr = [3, 4, 5, 4, 5, 3, 3, 33];
const result = removeDuplicate(arr);
console.log(result);
