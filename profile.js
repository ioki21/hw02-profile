//profile.js ჩემის შესახებ
const firtName = "ქეთი"; //string 
const city = "თბილისი"; //string

// ცვალებადი მონაცემები let 
let age = 30; //number
let completeLectures = 2; //number
let isStudent = true; //boolean

//let ცვლადის შეცვლა 
completeLectures = completeLectures + 1; //გახდა 3

//დაბეჭვდვა litereal_ით ("") და ${}_ით
console.log(`${firtName}, ${city}, ${age},${completeLectures},${isStudent}!`);
//ცვლილება typeof
console.log("firtName", typeof firtName); 
console.log("city",typeof city);
console.log("isStudent",typeof isStudent);