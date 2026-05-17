// =====================================================
// ES6 Class Syntax
// =====================================================


// class banayi
class UserClass {

    // constructor object create hote hi automatically call hota hai
    constructor(username, email, pass) {

        // current object me properties add ki
        this.email = email
        this.username = username
        this.pass = pass
    }


    // class method
    // password ke aage abc add karega
    encrptpass() {

        return `${this.pass}abc`
    }


    // username ko uppercase me convert karega
    changeusername() {

        return `${this.username.toUpperCase()}`
    }

}


// new keyword object create karta hai
const chai = new UserClass(
    "abhi",
    "ABhi@user.com",
    123
)


// method call
console.log(chai.encrptpass())

// Output:
// 123abc


console.log(chai.changeusername())

// Output:
// ABHI







// =====================================================
// Behind the scenes (without class)
// =====================================================


// Constructor Function
function UserFunction(username, email, pass) {

    // current object me properties add ki
    this.email = email
    this.username = username
    this.pass = pass
}


// prototype me method add kiya
// sab objects is method ko share karenge
UserFunction.prototype.encrptpass = function () {

    // password ke aage abc add karega
    return `${this.pass}abc`
}


// prototype me dusra method add kiya
UserFunction.prototype.changeusername = function () {

    // username uppercase karega
    return `${this.username.toUpperCase()}`
}



// object create kiya
const c = new UserFunction(
    "abhi",
    "ABhi@user.com",
    123
)


// method call
console.log(c.encrptpass())

// Output:
// 123abc


console.log(c.changeusername())

// Output:
// ABHI




/*
IMPORTANT:

Class internally prototype hi use karti hai.

Ye:

class UserClass {}

internally almost aisa hi hota hai:

function UserFunction(){}

+
UserFunction.prototype.methodName = function(){}
*/








// =====================================================
// Inheritance
// =====================================================


// Parent Class
class Nayabanda {

    // constructor
    constructor(username) {

        // current object me username save kiya
        this.username = username
    }


    // parent method
    logme() {

        console.log(`username is ${this.username}`)
    }
}




// Child Class
// teacher class parent class ko inherit kar rahi hai
class Teacher extends Nayabanda {

    constructor(username, email, pass) {

        // parent class constructor call
        // username parent ko bheja
        super(username)

        // child class properties
        this.email = email
        this.pass = pass
    }


    // child method
    addcourse() {

        console.log(`new course add by ${this.username}`)
    }

}




// object create kiya
const y = new Teacher(
    "chai",
    "abhi@12",
    123
)


// child method call
y.addcourse()

// Output:
// new course add by chai


// parent method bhi access kar sakte ho
y.logme()

// Output:
// username is chai




/*
IMPORTANT:

extends:
Child class ko parent class se connect karta hai

super():
Parent class constructor call karta hai


Prototype Chain:

y
↓
Teacher.prototype
↓
Nayabanda.prototype
↓
Object.prototype
↓
null

*/