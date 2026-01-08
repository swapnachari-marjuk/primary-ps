const sumOfNumbers = (nmbrs) => {
    let sum = 0
    
    for(let nmbr of nmbrs){
        sum = sum + nmbr
    }

    return sum
};

const arr = [3, 4, 5, 6, 7]
const result = sumOfNumbers(arr)
console.log(result);
