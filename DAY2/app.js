console.log("Hello World");
let age = 18;
console.log("Age =", age);
let student = {
    "std name": "Aditya"
};
console.log(student["std name"]);
function add(x,y){
    return x+y;
}


//function without name
console.log(function(x,y) {return x+y;}(10,20));
//arrow function
var fun1 = (x,y) =>{return x+y;};
console.log(fun1(6,5));


function add(x, y) {
    return x + y;
}

function sub(x, y) {
    return x - y;
}

console.log(add(1, 3)); // 4
console.log(sub(5, 6)); // -1