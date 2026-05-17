// 🔵 Promise 1: simple async task
const promiseone = new Promise(function(resolve, reject) {

    // ⏳ yaha async ka kaam ho raha hai (DB call / API / etc.)
    setTimeout(function() {
        console.log("async is complete") // task complete message
        
        resolve() // promise success ho gaya
    }, 1000)
})

// 👉 promise ko consume kar rahe hain
promiseone.then(function() {
    console.log("promise consume") // jab resolve hoga tab chalega
})


// 🔵 Promise 2: direct create + then
new Promise(function(resolve, reject) {

    setTimeout(function() {
        console.log("async 2") // async work done
        
        resolve() // success signal
    }, 1000)
})
.then(function() {
    console.log("async 2 resolve") // resolve ke baad chalega
})


// 🔵 Promise 3: object return kar raha hai
const promisethree = new Promise(function(resolve, reject) {

    setTimeout(function() {
        resolve({username:"abhinav", email:"easygame@gmail.com"}) // data return
    }, 1000)
})

// 👉 data receive
promisethree.then(function(user) {
    console.log(user) // object print hoga
})


// 🔴 Promise 4: error handling + chaining
const promisefour = new Promise(function(resolve, reject) {

    setTimeout(function() {
        let error = true // ❌ error true hai = reject hoga

        if(!error) {
            resolve({username:"ram", pas:"123"}) // success case
        }
        else {
            reject("error something went wrong") // fail case
        }
    }, 1000)
})


// 👉 chaining + error handle
const username = promisefour
.then((user) => {
    console.log(user) // user object print

    return user.username // next then ko pass hoga
})
.then((username) => {
    console.log(username) // sirf username print (ram)
})
.catch(function(error) {
    console.log(error) // ❌ error yaha handle hoga
})
.finally(() => {
    console.log("resolve ya reject dono case me chalega") // always run
})


// 🔵 Promise 5: async/await example
const promisefiver = new Promise(function(resolve, reject) {

    setTimeout(function() {
        let error = false // ✅ no error

        if(!error) {
            resolve({username:"ram", pas:"123"}) // success data
        }
        else {
            reject("error something went wrong") // fail case
        }
    }, 1000)
})


// 🔵 async/await function
async function consomePromisefiver() {

    try {
        // await matlab: jab tak promise complete na ho wait karo
        const respome = await promisefiver
        
        console.log(respome) // success data print
    }
    catch(error) {
        // agar reject hua to yaha aayega
        console.log(error)
    }
}

// 👉 function call
consomePromisefiver()