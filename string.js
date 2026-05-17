console.log("hello " + "india")

const name="abhinav"
const repoCount=50
//console.log(name+repoCount).  outdated

console.log(`hello my name is ${name} and myrepCount is ${repoCount}`)

//one more method decalre string

const gameName=new String('abhinav')//object

console.log(gameName[0])
//propert

console.log(gameName.length) 
console.log(gameName.charAt(3))
console.log(gameName.indexOf('a'))
console.log(gameName.substring(0,4))
console.log(gameName.slice(-8,4))
console.log(gameName.trim)

console.log((gameName.replace('a','i')))

console.log(gameName.includes('b'))

console.log(gameName.concat(name))