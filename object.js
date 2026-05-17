//singleton

Object.create//CONSTRUCTOR METHOD ,SINGLETON 

const tinderUser=new Object()
tinderUser.id="123abc"
tinderUser.name="Ram"
console.log(tinderUser)

const regular={
    fullname:{
        username:{
            firstname:"anhi",
            lastname:"kumar"
        }
    }
}

console.log(regular.fullname.username.lastname)

const obj1={1:"a",2:"b",3:"xx"}
const obj2={3:"a",4:"b",5:"xx"}
const obj3={obj1 ,obj2}
console.log(obj3)

const obj4=Object.assign({},obj1,obj2)
console.log(obj4)

//backend sa aya ha

const users=[
    {
        id:1,
    email:"abhin"    },

    {
        id:1,
    email:"abhin"    },

    {
        id:1,
    email:"abhin"    },

    {
        id:1,
    email:"abhin"    },
]

users[1].email
console.log(Object.keys(tinderUser))
console.log(Object.values(tinderUser))

console.log(tinderUser.hasOwnProperty('isloggin'))
//object literals

const mysym=Symbol("key1")


const JSUSER={
name:"anhinav",
course:"btech",
agr:21,
"full name":"anhinav kumar",
[mysym]:"mykey1",
}


console.log(JSUSER.name)//more method
console.log(JSUSER["full name"])
console.log(JSUSER["agr"])
console.log(JSUSER[mysym])

//koe be value change nhe kaer sake

JSUSER.agr=20

console.log(JSUSER.agr)

// Object.freeze(JSUSER)
console.log(JSUSER)

JSUSER.greeting=function(){
    console.log("hello Js")
}

JSUSER.greetingtwo=function(){
    console.log('hello Js, ${this.name}')
}


console.log(JSUSER.greeting())

console.log(JSUSER.greetingtwo())


//object destructiong and json Api

const course={
    coursename:"js in hindi",
    price:"999",
    courseInsstance:"hitesh"
}

// course.courseInsstance
const {courseInsstance:instructor}=course

console.log(instructor)

