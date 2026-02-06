//                                                Regular Function & Arrow Function



let user = {name: "Areeb", age: 22, city: "Karachi"}
function  regular() {
    console.log("Regular Function:", user.name, user.age, user.city);
} 
let arrow = () => {
    console.log("Arrow Function:", user.name, user.age, user.city);
}
regular();
arrow();
   

//                                            implicit & explicit return

let arrayNumbers = [1, 2, 3, 4, 5];
//                                                 Explicit return
let explicitReturn = arrayNumbers.map(function(num) {
    return num * 2;
});
console.log("Explicit Return:", explicitReturn);
//                                                   Implicit return
let implicitReturn = arrayNumbers.map(num => num * 3);
console.log("Implicit Return:", implicitReturn);


                                              //  Arrow Function in callbacks

let numbers = [10, 20, 30, 40, 50];

                           ///              regular Function  in callback

let normalFunction = numbers.map(function(num) {
    return num + 5;
});
console.log("Regular Function in Callback:", normalFunction);

//                                                Arrow Function in callback
let arrowFunction = numbers.map(num => num + 10);
console.log("Arrow Function in Callback:", arrowFunction);