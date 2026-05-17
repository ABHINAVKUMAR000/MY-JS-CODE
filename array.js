const arr=[0,1,2,3,4,"abhina"]

console.log(arr)
console.log(typeof(arr))

const arr2=new Array(1,2,3,4)
console.log(typeof(arr2))

arr.push(19)
console.log(arr)

arr.pop()
console.log(arr)

arr.unshift(9)
console.log(arr)

arr.shift()
console.log(arr)


console.log(arr.join("and")) 

const private=["abhi","ram","raju"]

const gov=["abhinav","rohit","rahul"]

// private.push(gov)

// console.log(private)

// console.log(private[3][2])

//concat new array ,sprerad

// const array=private.concat(gov)
// console.log(array)

// //spread


console.log(...private,...gov)

//flat

const anotherarray=[1,2,2,[4,56,6],[1,33,45]]
console.log(anotherarray.flat(Infinity))


