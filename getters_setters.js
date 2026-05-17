// class banayi
class User {

    // constructor object create hote hi automatically call hota hai
    constructor(email, password){

        // ye line direct property set nahi karti
        // ye setter ko call karti hai
        this.email = email

        // password setter call hoga
        this.password = password
    }


    // ==============================
    // EMAIL GETTER
    // ==============================

    // jab bhi:
    // obj.email
    // access hoga tab getter chalega
    get email(){

        // email uppercase me return karega
        return this._email.toUpperCase()
    }



    // ==============================
    // EMAIL SETTER
    // ==============================

    // jab bhi:
    // obj.email = value
    // chalega tab setter call hoga
    set email(value){

        // actual value _email me store ki
        this._email = value
    }




    // ==============================
    // PASSWORD GETTER
    // ==============================

    get password(){

        // password ke aage hitesh add karke return karega
        return `${this._password}hitesh`
    }



    // ==============================
    // PASSWORD SETTER
    // ==============================

    set password(value){

        // actual password _password me store hua
        this._password = value
    }
}



// new keyword object create karega
const hitesh = new User(
    "h@hitesh.ai",
    "abc"
)



// email access kiya
// getter call hoga
console.log(hitesh.email)


// Output:
// H@HITESH.AI