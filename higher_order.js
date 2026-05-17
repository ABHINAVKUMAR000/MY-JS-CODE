//for off

const arr=[1,2,3,4,5]

for (const element of arr) {
    console.log(element)
}


const greeting="hello coders"

for (const element of greeting) {
    element<1;
    console.log(`i Want to say that ${greeting} to all` )
   // break;//nhi lagoga to string jitna size ka hoga uta print kar dega 
}



//map=unique value,array jaisa hota hai ,apna app ak objecxt h


const map=new Map()
map.set('IN' , "India")
map.set('USA',"United states of America")
map.set('fr',"france")
map.set('IN' , "India")
map.set('IN' , "India")

console.log(map)

for (const [key ,value] of map) {
    console.log(key,value)
}

//for of loop object par directly nhi lagta  
const myobject={
    'game1':'freefire',
    'game2':'Cod',
    'game3':'pupg',
}

for (const [key,value] of myobject) {
    console.log(key ,value)
}

//jugad
const obj = {
    name: "Abhinav",
    age: 20
};

for (const key of Object.keys(obj)) {
    console.log(key);
}

//for IN

const obj={
    js:"javascript",
    cpp:"cpp",
}
for (const key in obj) {
    console.log(`${key} shortcut is for ${obj[key]}`)
}

const arr=[1,2,33]

for (const key in arr) {
//console.log(key)//index
    console.log(arr[key])
}
//map =n0 it is not ilterable

//foreach =higlyuse

const coding=["js","cpp","java","html","css"]

coding.forEach(element => {
    console.log(element)
});


function printme(item){
    console.log("hii")
}

coding.forEach(printme)

coding.forEach( (item,index,arr)=>{
console.log(item,index,arr)
})

const code=[
{
    language:"js",
    languagefilename:"js"
},


{
    language:"cpp",
    languagefilename:"c++"
},

{
    language:"react",
    languagefilename:"react"
},
]

const value=code.forEach ( i =>{
console.log(code[1].language)
console.log(i.language)
})

console.log(value)


//filter

const mynums=[1,2,34,5]

const neww =mynums.filter((num)=>num>5)

const newww=mynums.filter((num)=>{
    return num>0
})

mynums.forEach(element => {
   if(element>4){
console.log(element)
   }
});
console.log(neww)
console.log(newww)

//map

const myNUmber=[1,2,3,4,45,5,6,6]
const newmyNUmber=myNUmber.map( (num)=>num+10)

console.log(newmyNUmber)

//chaining

const n=myNUmber.map((i)=>i+1).filter((i)=>i>2)

console.log(n)

//reduce

const red=[1,2,3]

const blue=red.reduce(function (acc,cv){
    console.log(`acc:${acc} and currval :${cv}`)
    return acc+cv
},0)

const nums = [1, 2, 3, 4]

const result = nums.reduce((acc, curr) => acc * curr, 1)

console.log(result)

const cart = [200, 300, 500]

const total = cart.reduce((acc, price) => acc + price, 0)

console.log(total)

const cart = [
    { item: "book", price: 200 },
    { item: "pen", price: 50 },
    { item: "bag", price: 1000 }
]

const total = cart.reduce((acc, curr) => {
    return acc + curr.price
}, 0)

console.log(total)