//Stack(Primitive),Heap(Non-Primitive)

//---->Stack memory(call by value)
 let myyoutube="Hussainmehdi";
let anotheryoutube=myyoutube;
anotheryoutube="Khancollege"
console.log(anotheryoutube);
console.log(myyoutube);

//---->Heap memory(call by reference)
let user1={
    email:"Hussain",
    address:"Suraj miani"
}
let user2=user1;
user2.email="Khancollege"
console.log(user1.email);
console.log(user2.email);