import fs from "fs";

// This array will store ALL animals flattened from data.json
const animals = [];

// data.json contains ONE big object with 3 keys: "water", "air", "ground".
// Each key maps to an array of animal objects.
const fileName = "data.json";

/*
1) Load data from data.json and push EVERY animal into the `animals` array.
   - Read the JSON with !!readFileSync!!
   - add every animal to animals array
   - normalize each item to this shape:

   {
     id: 1,                  // assign consecutive IDs starting from 1
     type: "water",          // one of: "water" | "air" | "ground"
     name: {
       hu: "",               // split the provided "name" field into Hungarian + English
       en: ""                // e.g. "Gepárd (Cheetah)" -> hu: "Gepárd", en: "Cheetah"
     },
     speed: {
       kmh: 100,
       mph: 62.14            // convert from km/h using 1 km/h ≈ 0.621371 mph
     },
     habitat: ["a", "b", "c"], // turn the string into an array (split by comma, trim spaces)
     img: ""                 // copy as-is
   }

   Tips:
   - You can detect the English name inside parentheses.
   - Be careful with items that already have clear HU + EN or missing parts.
   - Round mph to 2 decimals if you like.
*/

// After you populate `animals`, console.log it and verify you have exactly 30 items.
const loadData = async (fileName) => {};

const rootElement = document.getElementById("root");

/*
2) Build a card component (as a string) for a single animal.
   - Use a function expression that returns a STRING with HTML markup.
   - Use template literals for interpolation.
   - Include at least: image, names (HU + EN), type, speed (km/h + mph), habitat list.
*/
const animalCard = function (animal) {};

/*
3) Render ALL water animals as cards:
   - Create a <div> that will contain only water animals.
   - For each water animal in `animals`, generate a card with animalCard() and append it.
   - Append this water <div> to the rootElement so you can see the result.
   - Check CSS Grid on the internet and apply it to the container <div> to get a nice grid layout.
*/

/*
4) Create a pure DOM version for list items:
   - Write `animalListElement(animal)` that RETURNS an <li> element (NOT a string),
     created via document.createElement and filled via DOM APIs.
   - The <li> can contain the HU + EN name and speed.
*/
const animalListElement = (animal) => {};

/*
5) Render ALL air animals as a vertical list:
   - Create a container <div> (e.g., airDiv).
   - Inside it, create a <ul> to hold every air animal.
   - For each air animal, create an <li> via animalListElement() and append it to the <ul>.
   - Append the <ul> to airDiv, then append airDiv to rootElement.
   - Use Flexbox on the <ul>:
       * display: flex;
       * flex-direction: column;  (stack items vertically)
     Optionally, inside each <li>, you can lay out content with flex-row.
*/

/*
6) Render ALL ground animals in an HTML table:
   - Create a container <div> (e.g., groundDiv).
   - Create a <table> with <thead> and <tbody>.
   - <thead> should contain column headings (e.g., Name (HU/EN), Speed km/h, Speed mph, Habitat).
   - <tbody> should contain one <tr> per ground animal.
   - Append the table to groundDiv, then groundDiv to rootElement.
   - Look up basic table structure and semantics if needed.
*/

// 7. Make it more stylish with css!
