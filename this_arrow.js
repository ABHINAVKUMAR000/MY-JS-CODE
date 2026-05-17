const user=
{
    username:"Abhinav",
    price:"199",


welconmessage:function(){
console.log(`${this.username},welcome to website`)
console.log(this)
}}

//current context ko reffer

user.welconmessage()
user.username="anchit"

user.welconmessage()

console.log(this)//empty beacuse we are in node environment

function chai(){
    let user="a"
    console.log(this.user)
}

chai() //undefined 



// const chai =function(){
//     let user="abjinav"
//     console.log(this.username)
// }
// chai() //undefined


// arrow function

// const chai =()=>{
//     let user="abjinav"
//     console.log(this.username)
// }
// chai() 

// Explicit Return 
const addtwo=(num1,num2)=>{
return num1+num2
}
console.log(
addtwo(0,0.1))



// Implicit Return 
const addtwo=(num1,num2)=>num1+num2. 
console.log(
addtwo(0,0.1))


//object 
const addtwo=(num1,num2)=>({
    username:"ram"
})

console.log(addtwo(1.1))

