//oop

//object litrals

const user={
    name:"abhinav",
    loginCounr:2,
           signedIn:true,


getdet : function(){
    console.log("user details")
}
}
console.log(user.name)
console.log(user.getdet())


console.log(this)

//constructor function 

// const po=new Promise()
//const date=new Date()//ak he object sa militplile instance bna sakta ho
//new =naya context bana ma kaam ata ha  ,constructor function

function User(username,logginCount,isloogesIn){
this.username=username //variable=pass

this.logginCount=logginCount

this.isloogesIn=isloogesIn
// return this. (implict define hor he ha)
}

const userone=new User("hitman",3,false)
const usertwo=new User("abhi")
console.log(userone.constructor)//constructor function haar baar new instance(copy) deta hitman
console.log(usertwo)

