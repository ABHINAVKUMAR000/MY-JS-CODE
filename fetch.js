// async function banayi (hamesha promise return karti hai)
async function getAllUser() {

   try {
        // 🌐 API call kiya (fetch returns a promise)
        const response = await fetch('https://jsonplaceholder.typicode.com/users')

        // 🔄 response ko JSON format me convert kar rahe hain
        // (ye bhi async hota hai isliye await lagta hai)
        const data = await response.json()

        // 📦 final data print kar diya
        console.log(data)
   } 

   catch(error){
        // ❌ agar koi error aaya (network issue etc.)
        console.log("error haii")
   }
}

// 🚀 function call kiya
getAllUser()





// 🌐 API call start (fetch returns a promise)
fetch('https://jsonplaceholder.typicode.com/users')

.then((response) => {
    // 🔄 response ko JSON me convert karna
    // (ye bhi promise return karta hai)
    return response.json()
})

.then((data) => {
    // 📦 final data mil gaya
    console.log(data)
})

.catch((error) => {
    // ❌ agar kisi bhi step me error aaya
    console.log(error)
})

