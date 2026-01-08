const findFactorial = (nmbr) => {
  let fact = 1;
  for (let i = 1; i <= nmbr; i++) {
    fact = fact* i
  }
  console.log(fact);
};


findFactorial(6)