//                                 Scope Explanation

// Inside the var block
{
    var Bike= 10;
    let Car = 20;
    console.log("Car & Bike Sale Out:", Bike, Car,); 
}
// Outside the var block
console.log("Bike - UniqueThis is a Bike Price:(Rs=123,500)", Bike); 

// Inside the let block
{
    let Bike = 40;
    var Car = 60;
    console.log("This Month Sales Car & Bike:", Bike, Car);
}
// Outside the let block
console.log("Car-Honda This is Car Price:(Rs=9,000,000)", Car); 


//                           Re-declaration and re-assignment Tests

// Re-declaring with var (allowed) 
try {
  var Honda = 10;
  var Suzaki = 20; 
  console.log("This is a Pakistan Most popular Cars Honda & Suzaki", Honda, Suzaki);
} catch (err) {
  console.log("This a Non Popular Cars", err.message);
}

// Re-declaring with let (not allowed) 
try {
  let BmwBike = 5;
  let BmwCars= 15; 
  console.log("Both Demand In Pakistan Market  BmwBike & BmwCars", BmwCars, BmwBike);
} catch (err) {
  console.log("But This Most Popular Car in Pakistan is Expersive", err.message);
}

//Indirect modification of a const object (allowed) 
try {
  const Bus = { count: 1 };
  Bus.count = 2; 
  console.log("[Bus is Poor Serive in Karachi]",Bus.count);
} catch (err) {
  console.log("[Bus is not available in Karachi]:", err.message);
}

                            // Indirect modification of a const array (allowed)
try {
  const CarBrand = [Honda , Suzaki, BMW, Toyota, Audi, Ford, KIA, MG, Nissan, Hyundai,];
  CarBrand.push(4); 
  console.log("This Most Popular Car Brands in WorldWide are:", CarBrand);
} catch (err) {
  console.log("But Is Most Modern In To Market Short Cars Collection", err.message);
}


                    // Loop Behavior with Test
 // Using var/let/const in a loop
 
 for (var i = 1; i<=3; i++) {setTimeout(() => console.log("Using var in a loop:", i),);}
for (let j = 1; j<= 3; j++) {setTimeout(() => console.log("Using let in a loop:", j),);}
const k = [1,2,3];
for (const item of k) {setTimeout(() => console.log("Using const in a loop:", item),);}


//("Assigement Section-1 has been Completed");
