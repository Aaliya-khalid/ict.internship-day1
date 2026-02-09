let fruits = ["Apple","Grapes",1];
console.log(fruits);
console.log(fruits[0]);
//to add an element in the last of this array
fruits.push("Banana");
console.log(fruits);
// add first elemnt
fruits.unshift("Mango");
console.log(fruits);
// delete last element
fruits.pop();
console.log(fruits);
// delete frst element
fruits.shift();
console.log(fruits);
// find the length of an array
console.log(fruits.length);
// array of object
let MCAbatchA =[
    {name:"Aaliya", rollno: 1},
    {name:"Aleena", rollno: 7},
    {name:"Naufiya", rollno: 39}
];
console.log(MCAbatchA[1].name);
console.log(`${MCAbatchA[0].name} Rollno : ${MCAbatchA[0].rollno} from MCA batch`);