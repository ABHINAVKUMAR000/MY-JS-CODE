//for

for (let i = 0; i < 10; i++) {
const element=i;

if(element==5){
    console.log("5 is best number")
}
console.log(element)
}


for (let i = 0; i < 10; i++) {
    console.log(`outer loop value :${i}`)
for(let j=0;j<10;j++){
// console.log(`INNER loop ${j} and index ${i}`)
console.log(i + "*" +j +"-"+i*j)
}
}

let myarray=["flash","batman","superman"]

for (let index = 0; index < myarray.length; index++) {
    const element = myarray[index];
    console.log(element)
}


//brak and countiu

for (let i = 1; i <= 5; i++) {
  if (i === 3) {
    break;
  }
  console.log(i);
}


for (let i = 1; i <= 5; i++) {
  if (i === 3) {
    continue;
  }
  console.log(i);
}


let i = 1;

while (i <= 5) {
  console.log(i);
  i++;
}


let i = 1;

do {
  console.log(i);
  i++;
} while (i <= 5);



let i = 10;

do {
  console.log(i);
} while (i < 5); //10

