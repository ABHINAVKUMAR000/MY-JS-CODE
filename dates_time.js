//date

let mydate =new Date()//date ka object ,instance

console.log(mydate.toString())
console.log(mydate.toDateString())
console.log(mydate.toISOString())
console.log(mydate.toJSON())
console.log(mydate.toLocaleString())
console.log(mydate.toLocaleTimeString())
console.log(mydate.toTimeString())
console.log(mydate.toUTCString())

//apni date
 let mycreateddate=new Date(2023,0,23)
 console.log(mycreateddate.toDateString())


let mynewcreateddate = new Date("2023-01-14");
console.log(mynewcreateddate.toLocaleString());

//time

let mytime= Date.now()
console.log(mytime)

console.log(mynewcreateddate.getTime())

console.log(Math.floor(Date.now()/1000))

let newDate=new Date()
console.log(newDate.getMonth())

newDate.toLocaleString('default',{
    weekday:"long"
})