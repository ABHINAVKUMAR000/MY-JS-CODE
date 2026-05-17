class nayabanda{
    constructor(username){
        this.username=username
    }

    logme()
    {
        console.log(`username is ${this.username}`)
    }
}

class teacher extends nayabanda{
    constructor(username,email,pass){
        super(username)
        this.email=email
        this.pass=pass
    }

    addcourse(){
        console.log(`new course add by ${this.username}`);
        
    }

}

const y= new teacher("chai ","abhi@12",123)
y.addcourse()