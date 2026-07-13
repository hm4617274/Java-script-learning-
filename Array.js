const arr= [0,1,2,3,4,5]

// arr.push(7);
// arr.pop();
// arr.unshift(6);
// arr.shift();

// console.log(arr.indexOf(4));
// console.log(arr.includes(9));
// console.log(arr);
// const newarr = arr.join()
// console.log(newarr);

//slice , splice

//Slice not manupulate the original array
console.log("A",arr);
const myn1=arr.slice(1,3)
console.log(myn1);
console.log("B",arr);
//Splice Manupulate the original array
const myn2 =arr.splice(1,3)
console.log("C",arr);
console.log(myn2);
