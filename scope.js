if(true){

let a=10

const b=90

var c=222

}

// console.log(a)
// console.log(b)
console.log(c)

// {}=scope

//nested scope

function one(){
    const username="abhinav"

    function two(){
        const website="youtube"
        console.log(username)
    }

    // console.log(website)
    two()
}

one()


//important


console.log((addone(5)))

function addone(num){
return num+1
}

(addone(5))



console.log(addtwo(5))//error
const addtwo=function(num){
    return num+2
}

addtwo(5)