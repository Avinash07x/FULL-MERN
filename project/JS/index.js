// let revarse = "AVINASH";

// let result = revarse.split("").reverse().join("");
// console.log(result);

// let palindrome = "AVINASH";
// let result = palindrome.split("").reverse().join("");
// if (palindrome === result) {
//     console.log(`${palindrome} is a palindrome`);
// } else {
//     console.log(`${palindrome} is not a palindrome`);
// }

// let duplicate = "AVINASHSHARMA";
// let result = "";
// for (let i = 0; i < duplicate.length; i++) {
//     if (!result.includes(duplicate[i])) {
//         result += duplicate[i];
//     }
// }
// console.log(result);

// let count = "AVINASHSHARMA";
// let vowel = 0 , consonant = 0  ;
// for (let i = 0; i < count.length; i++) {
//     let char = count[i].toLowerCase();  
//     if (char === "a" || char === "e" || char === "i" || char === "o" || char === "u") {
//         vowel++;
//     } else {
//         consonant++;
//     }
// }
// console.log(`Vowels: ${vowel}, Consonants: ${consonant}`);

// let fristlettercapitalize = "avinash sharma";
// let result = fristlettercapitalize.split(" ").map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(" ");
// console.log(result);

// let sentence = "avinash sharma from india";
// let result = sentence.split(" ").map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(" ");
// console.log(result);

// let anagrams = "listen silent";
// let words = anagrams.split(" ");
// let sortedWords = words.map(word => word.split("").sort().join(""));
// let result = sortedWords.every((word, index) => word === sortedWords[0]);
// console.log(result);

// let nonrepeatingcharacter = "AVINASHSHARMA";
// let charCount = {};
// for (let char of nonrepeatingcharacter) {
//     charCount[char] = (charCount[char] || 0) + 1;
// }
// let result = Object.keys(charCount).find(char => charCount[char] === 1);
// console.log(result);

// let removeallspaces = "A V I N A S H   S H A R M A";
// let result = removeallspaces.replace(/\s+/g, '');
// console.log(result);

// let countnumberofwords = "AVINASH SHARMA FROM INDIA";
// let result = countnumberofwords.trim().split(/\s+/).length;
// console.log(result);

// let primenumber = 2005
// let isPrime = true;
// for (let i = 2; i < primenumber; i++) {
//     if (primenumber % i === 0) {
//         isPrime = false;
//         break;
//     }
// }
// console.log(isPrime);

// let fectorial = 3 ;
// let result = 1; 
// for (let i = 1; i <= fectorial; i++) {
//     result *= i;
// }
// console.log(result);

// node server

// const http = require('http');
// http.createServer((req, res) => {
//     res.writeHead(200, { 'Content-Type': 'text/html' });
//     res.write('<h1>Hello World</h1>');
//     res.end();
// }).listen(3000, () => {
//     console.log('Server is running on http://localhost:3000');
// });

// const fs = require('fs');
// fs.readFile('index.html', 'utf8', (err, data) => {
//     if (err) {
//         console.error('Error reading file:', err);
//         return;
//     }
//     console.log(data);
// });

// fs.writeFile('output.txt', 'Hello, this is a test file.', (err) => {
//     if (err) {
//         console.error('Error writing file:', err);
//         return;
//     }    
//     console.log('File written successfully.');
// });


// let secordsmintestimer = 0;
// setInterval(() => {
//     secordsmintestimer++;
//     console.log(secordsmintestimer);
// }, 1000);

// const express = require('express');
// const app = express();

// app.get('/', (req, res) => {
//     res.json({ message: 'Hello, this is a JSON response.' });
// });

// app.get('/html', (req, res) => {
//     res.sendFile(path.join(__dirname, 'public', 'index.html'));
// });

// app.post('/submit', (req, res) => {
//     res.json({ message: 'Form submitted successfully.' });
// });

// app.use(express.static('public'));

// app.use((req, res) => {
//     res.status(404).json({ error: 'Not Found' });
// });

// router.get('/data', (req, res) => {
//     res.json({ data: 'Sample data' });
// });




// app.listen(3000, () => {
//     console.log('Server is running on http://localhost:3000');
// });

// res.json({ message: 'Hello, this is a JSON response.' });
// res.sendFile(path.join(__dirname, 'public', 'index.html'));


// db.collection().insertOne({ name: 'Avinash', age: 30 });
// db.collection().find();
// db.collection().updateOne();
// db.collection().deleteOne();

