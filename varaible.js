const account_ID=10

let accountEmail="abhi@.com";

var account_pasword="011";

account_city="shamli";


// account_ID=2;//error a gye beacuse const ma hai ,not allowed

accountEmail="ram@accountEmail.com"

account_pasword="21111"

account_city="roorke";

console.log(account_ID);

console.table([account_ID,accountEmail,account_pasword,account_city])



// var vs let

if (true){
    var age =10}
    console.log(age)  //wtf global scoped ,update ho jayge but not redclared

if(true){
    let AGE =10}
    console.log(AGE) //MUJA NE PTA AGE  ,black ma hota to mja ata yrr

    