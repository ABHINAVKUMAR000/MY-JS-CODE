// Simple function banayi jo number ko 5 se multiply karegi
function multiby5(num){
    return num * 5
}

// Function bhi JS me object hota hai
// Isliye hum usme custom properties add kar sakte hain
multiby5.power = 2


// Function call
console.log(multiby5(5))  
// Output: 25


// Function ki custom property access ki
console.log(multiby5.power);  
// Output: 2


// Har function ke paas ek prototype object hota hai
console.log(multiby5.prototype);

/*
Output something like:
{
   constructor: f
}
*/


// Constructor Function
// Multiple users create karne ke liye use hota hai
function createuser(username, score){

   // this current object ko represent karta hai

   // object me username property add ki
   this.username = username

   // object me score property add ki
   this.score = score
}


// Prototype me method add kiya
// Sab objects isko share karenge
createuser.prototype.increment = function(){

   // jis object ne function call kiya
   // uska score increase hoga
   this.score++;
}  


// Ek aur method prototype me add ki
createuser.prototype.printme = function(){

    // current object ka score print karega
    console.log(`price is ${this.score}`)
}


// new keyword:
// 1. Empty object banata hai
// 2. this ko us object se bind karta hai
// 3. prototype connect karta hai
// 4. object return karta hai

const f = new createuser("chips",20)

const j = new createuser("colddrink",39)


// f object printme method use kar raha hai
// JS pehle f me dhundega
// nahi mila to prototype me jayega
f.printme()

// Output:
// price is 20