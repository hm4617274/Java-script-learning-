const name="Hussain";
const age=23;
console.log(`hello my name is ${name} and my age is ${age}`);
const gameName =new String ('Mehdi-Hussain-Siddiqui')
console.log(gameName[0]);
console.log(gameName.__proto__);
console.log(gameName.toUpperCase());
console.log(gameName.charAt(3));
console.log(gameName.indexOf('d'));
const newString =gameName.substring(0,4)
console.log(newString);

const anothermethod = gameName.slice(-2,4)
console.log(anothermethod);
const newstringOne ="   Zul   "
console.log(newstringOne);
console.log(newstringOne.trim());

const url="hm4617274@"
console.log(url.replace('@','-'));
console.log(url.includes('khan'));

console.log(gameName.split('-'));

const sentence = "JavaScript is awesome";

const result = sentence.split(" ");

console.log(result);
console.log(result.length);