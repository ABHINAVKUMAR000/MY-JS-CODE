function saymayname(){
    console.log("hii")
}

saymayname()

//1
function addtwono(number1,number2){ //number 1,2=parameter
console.log(number1+number2)
}

const result=addtwono(3,4)//argument

console.log(result)//undefined



//2
function at(no1,no2){
    // let newresult=no1+no2
    // return newresult

    return no1+no2

    console.log("hello")
}

const newresult=at(1,1)

console.log(newresult)


//3

function loginmessage(username="sam"){
    if(username===undefined){
        console.log("please enter username")
        return
    }
    return `${username} just login`
}

console.log(loginmessage("abhinav"))

//function with object

function calculatecartprice(...num1){
    return num1
}

console.log(calculatecartprice(2,3,3,5))


const user={
    username:"abhinav",
    price:"100"
}

function handleject(anyobject){
    console.log(`username is ${anyobject.username} and price ${anyobject.price}`)
}
// handleject(user)

handleject({
    username:"sam",
    price:0,
})

const myarray=[200,3000,600]

function k(getarray){
return getarray[2]
}

// console.log(k(myarray))

console.log(k([300,100,222]))


