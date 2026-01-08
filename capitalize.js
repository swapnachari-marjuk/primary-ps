const capitalizLetter = (str) => {
  const splitedStr = str.split(" ");
  const capitalizedWord = splitedStr.map(
    (str) => str.charAt(0).toUpperCase() + str.slice(1)
  );
  const capitalizedSentence = capitalizedWord.join(" ");
  return capitalizedSentence;
};

const result = capitalizLetter("i am ahmad marjuk.");
console.log(result);