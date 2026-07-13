//Non-Singleton object
// const app  = {}
//Singleton object
const app= new Object()
app.name="Hussain"
app.id=1
app.loggedIn=false
// console.log(app);
const student ={
  email:"hm4617274",
   fullname:
   {
     Userfullname:{

      firstname:"Hussain",
      Lastname:"Mehdi"
   }
}
}

// console.log(student.fullname.Userfullname.firstname);

const obj1={1:"a",2:"b"}
const obj2={3:"c",4:"d"}
const obj4={5:"c",6:"d"}
//const obj3 ={obj1,obj2}
// const obj3=Object.assign(obj1,obj2,obj4)

const obj3={...obj1,...obj2,...obj4}
//  console.log(obj3);

//When data comes from Database in this form( Array of object)
// const user =[
// {
//     id:1,
//     name:"Hussain"
// },
// {
//     id:2,
//     name:"Mehdi"
// },
// ]
console.log(app);
console.log(Object.keys(app));
console.log(Object.entries(app));
console.log(app.hasOwnProperty('loggedIn'));
