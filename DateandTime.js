// let myDate = new Date()
// console.log(myDate);
// console.log(myDate.toDateString());
// console.log(myDate.toLocaleString());
// console.log(typeof myDate);

// let CreateDateTime=new Date(2026,1,23)
// let CreateDateTime=new Date(2023,0,25,5,3)
//MM-DD--YYYY//  
let CreateDateTime=new Date("06-9-2026")
// console.log(CreateDateTime.toLocaleString());

// let CreatMyDate = new Date (2026,6,8)
// console.log(CreatMyDate.toDateString());

// let myTimeStamp=  Date.now()
// // console.log(myTimeStamp);
// // console.log(CreateDateTime.getTime());
// //convert into millisec to Sec
// console.log(Math.floor(Date.now()/1000));

let myDate=new Date()
// console.log(myDate.getMonth()+1);
// console.log(myDate.getDate());

console.log(`${myDate.getDate()} and the hours is ${myDate.getHours()}`);
console.log(myDate.toLocaleString('default',{
    month:"long",
}));



