console.log(3+0) 
console.log(1+1)


//datatype

let name="abhinav"//string
let age=18 //number
let isloggedin=false //boolean
let x;//undefined

let y=null//null

let big=1212232123456789012345678901234567890n;

console.table([
  typeof name,
  typeof age,
  typeof isloggedin,
  typeof x,
  typeof y,
  typeof big
]);


//symbol

let id1 = Symbol("user");
let id2 = Symbol("user");

console.log(id1 === id2);
