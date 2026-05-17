// Function jo username set karega
function setusername(username){

    // current object me username property add kar di
    this.username = username
}


// Constructor Function
// Multiple users create karne ke liye
function createuser(username, email, pass){

    // setusername function call kiya
    // aur uska this current object bana diya
    setusername.call(this, username)

    // current object me email add ki
    this.email = email

    // current object me password add kiya
    this.pass = pass
}


// new keyword:
// 1. Empty object banata hai
// 2. this ko us object se connect karta hai
// 3. Object return karta hai

const chai = new createuser(
    "abhi",
    "ram@createuser.com",
    "123"
)


// Final object print
console.log(chai)


/*
Output:

createuser {
  username: 'abhi',
  email: 'ram@createuser.com',
  pass: '123'
}

*/