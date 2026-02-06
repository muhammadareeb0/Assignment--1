
//                                           Mini JavaScript Analyzer

//                                         Sample variable declarations
const declaration = [
    "const name = 'Areeb'",
    "let age = 25",
    "var score = 100",
    "let isActive = true",
    "const colors = ['red', 'green', 'blue']",
    "var details = { city: 'Karachi', zip: 75330 }"
];  

//                                         Analyzer using iterators 
function Variables(list) {
    const results = [];
    const iterator = list[Symbol.iterator]();
    let current = iterator.next();
    while (!current.done) {
        let declaration = current.value;
        let parts = declaration.split("=");
        let leftPart = parts[0].trim();
        let valuePart = parts[1] ? parts[1].trim() : undefined;
        const [keyword, varName] = leftPart.split(" ");
        results.push({ keyword, varName, type: typeof valuePart, value: valuePart });
        current = iterator.next();}
    return results;}
//                               Format output using multi-line template literals
const report = Variables(declaration).map(item => `Variable Name: ${item.varName}Declaration: ${item.keyword}Type: ${item.type}Value: ${item.value}`);
console.log(report); 
// Reflection Logs
console.log("Reflection Logs:");
console.log(`
1. Using 'eval' dynamically can throw errors when the value is undefined or complex (like objects/arrays) – required try/catch.
2. Arrow functions can't always replace traditional functions when using 'this' or certain dynamic scoping; had to keep iterator loop normal.
3. Splitting variable declarations by '=' fails if the value contains '=' itself (e.g., a string with '='), causing incorrect parsing.
`);