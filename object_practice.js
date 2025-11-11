const a = ["hello", "hi", "bye", "good morning"];
const countIt = count => count + 1;

const lengthOfData = a.reduce(countIt, 0);
const objectedData = (object, dataLength, value, index) => {
  object[index] = value;

  if(index === dataLength - 1) {
    object["length"] = dataLength;
  }

  return object;
} 

const convertedData = (object, value, index) => objectedData(object, lengthOfData, value, index);

const transform = a.reduce(convertedData, {})
console.log(transform);

























// const candidates = {name : "Ayush", age : 19};
// // const square = num => num ** 2;
// // const division = (dividend, divisor) => dividend / divisor; 
// // const occurences = (frequencyTable, value) => {
// //   const index = frequencyTable.findIndex((row) => row[0] === value);

// //   if (index === -1) {
// //     frequencyTable.push([value, 1]);

// //     return frequencyTable;
// //   }

// //   frequencyTable[index][1] += 1;
// //   return frequencyTable;
// // };

// // const table = data =>  data.reduce(occurences, [])
// // const printing = data => console.log(data);

// // const Math = {sqr : square, divide : division, frequency : table}
// // const print = {log : printing}
// console.log(candidates);
// // log
