// add two numbers
function add(a,b){
    let c=a+b;
    return c;
    // console.log(c);
}
// add(3,3);
let p=add(3,3);
console.log(p);
// arrow function
const arrowAdd = (a,b) => {
    console.log(a+b);
};
arrowAdd(2,2);
// concatenate frstname and lastname
const myName = (first,last) => {
    // console.log("my full name is : ",first+' '+last);
    console.log(`My full name is ${first} ${last}`);
};
myName("Aaliya","Khalid");