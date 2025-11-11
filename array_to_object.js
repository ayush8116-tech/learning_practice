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