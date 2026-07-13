//When we create object thorugh constructor create singleton object 
//Jab ham literals ki trah declare kerty hain to singleton nahi bany ga
 const mySym=Symbol("key1")
//Object literals

const JsUser={
    "full name":"Hussain",
    age:20,
    [mySym]:"mykey1",
    location:"Multan",
    email:"hm4617274@gmail.com",
    islogged:false,
    loggedinlastDays:["Monday","Tuesday","Wednesday"]
}
// console.log(JsUser.email);
// console.log(JsUser["email"]);
// console.log(JsUser["full name"]);
// console.log(JsUser[mySym]);

// JsUser.email="Mehdisiddiqui"
// Object.freeze(JsUser)
// JsUser.email="khansiddiqui"
// console.log(JsUser.email);

// console.log(JsUser);


JsUser.greeting=function(){
    console.log("Hello Js user");
    
}

//Reference for the same object use this 
JsUser.greeting2=function(){
    console.log(`Hello Js, ${this["full name"]}`);
    
}
console.log(JsUser.greeting());
console.log(JsUser.greeting2());
