//if statement


const isuserloggedin=true
const temperature=41
if (temperature<50) {
    console.log("less than 50")
}
else{
console.log("temp is greator than 50")
}

console.log("execute")


const score=200

if(score>100){
    let power="fly"
    console.log(`user power:${power}`)
}


// <,>,<=,>=,==,!=,===,!==

//shortend notation

const balance =1000
//implict scope
//if(balance>500)console.log("test"),console.log("test2")//maat karna aisa



//multiple 

if(balance<500){
    console.log("less than 500")
}
else if(balance <750){
    console.log("less than ")
}

else if(balance <900){
console.log("less than 1200")
}

else{
    console.log("less than 1200")
}

const userlogrgedin=true
const debitcard=true
const loggedInfromgoogle=false
const loggedInfromemail=true

if(userlogrgedin&& debitcard){
    console.log("Allow to buy course")
}

if(loggedInfromemail || loggedInfromgoogle){
    console.log("user logged in")
}

//switch
let day = 2;

switch (day) {
  case 1:
    console.log("Monday");
    break;

  case 2:
    console.log("Tuesday");
    break;

  case 3:
    console.log("Wednesday");
    break;

  default:
    console.log("Invalid day");
}

//truthy value
const useremail=" "

if(useremail){
    console.log("go to user")
}
else{
    console.log("Dont have")
}

const email=[]
if(email.length==0){
    console.log("array is empty")
}

const eqmail={}
if(Object.keys(eqmail).length==0){
    console.log("obj is empty")
}

//nullish coalescing operstor(???):null undefined

let val1
val1=5??10

console.log(val1)

let val2
val2=null??15

console.log(val2)


let val3
val3=undefined??15

console.log(val3)

//ternary operator

const icecream=100

icecream>=80 ?console.log("true") : console.log("false")