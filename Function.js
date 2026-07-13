// function addTwoNumbers(number1,number2){
// console.log(number1+number2);

// }
function addTwoNumbers(number1,number2){
// let result=number1+number2
// return result

return number1+number2
}
const result = addTwoNumbers(2,5)
//console.log(result);


function loginUserMessage(username="sam"){
    if(username===undefined){
        console.log("Please enter a username");
        return
    }
return `${username} just logged in`
}
//console.log(loginUserMessage("Hussain"))
// console.log(loginUserMessage());

//--->Function with object
function calculateCartPrice(...num1){
 return num1
}
console.log(calculateCartPrice(200,3000,400,5000))

// function calculateCartPrice(val1,val2,...num1){
//  return num1
// }
// console.log(calculateCartPrice(200,3000,400,5000))


const user={
    username:"Hussain",
    price:500
}
function handleObject(anyObject){
    console.log(`Username ${anyObject.username} and Their course price ${anyObject.price}`);
}
//handleObject(user)
handleObject({
    username:"sam",
    price:399
})

// const MynewArr=[200,300,400,500]
function returnsecondvaluse(getarray){
    return getarray[1]
}
//console.log(returnsecondvaluse(MynewArr));
console.log(returnsecondvaluse([200,300,400,500]));

