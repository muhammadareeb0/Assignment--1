//                                         Iterators & For...of


//                                          Manaual iteration with iterators

const myArray = [10, 20];
const iterator = myArray[Symbol.iterator]();
console.log("Manual Iteration with Iterator:");
console.log(iterator.next());
console.log(iterator.next());
console.log(iterator.next());

//                                         Comparing Loops

let fruits = ["Apple", "Banana", "Cherry", "Date", "Elderberry", "Fig", "Grape", "Honeydew", "Jackfruit"];

//for loop using

for (let i = 0; i < fruits.length; i++) {
    console.log("For Loop:", fruits[i]);
}
//for...of loop using
for (let key in fruits) {
    console.log("For.....of Loop:", fruits[key]   );
}
//for...of loop using
for (let value of fruits) {
    console.log("For---------of Loop:", value);
}


//                                          real-world Iterators Usage


let Workers = [{id :1, title:"Manager"}, {id :2, title:"Developer"}, {id :3, title:"Designer"}, {id :4, title:"Tester"}, {id :5, title:"Support"}];

console.log("Real-World Iterators Usage:");
for (let worker of Workers) {
    console.log(`Worker ID: ${worker.id}, Title: ${worker.title}`);
}