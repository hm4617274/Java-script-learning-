const name=["Muhammad","Ali","Hassan","Hussain"]
const subName=["Mustafa","Murtaza","Mujtaba","Abbas"]

// name.push(subName)

// console.log(name);
// console.log(name[4][1]);
//Merge array with concat method
// const total = name.concat(subName)
// console.log( total);

//Spread operator use to merge array
const all_heros= [...name,...subName]
// console.log(all_heros);

const anotherarr=[1,2,[3,4,5],6,[6,7,[8,9]]]
const resultanother=anotherarr.flat(Infinity)
console.log(resultanother);

//To Check array or not
// console.log(Array.isArray("Hussain"));
// console.log(Array.from("Hussain"));

console.log(Array.from({name:"Hussain"}));//interesting(Make the array from key or values so use this search it.)

let score1=300
let score2=400
let score3=500
console.log(Array.of(score1,score2,score3));
