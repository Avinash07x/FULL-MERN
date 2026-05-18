// const reverseString = (str) => {
//     return str.split('').reverse().join('');
// }
// console.log(reverseString("Hello World"));

// const polindromeCheck = (str) => {
//     const reversedStr = str.split('').reverse().join('');
//     return str === reversedStr;
// }
// console.log(polindromeCheck("madam"));
// console.log(polindromeCheck("hello"));

// const converdecimalToBinary = (num) => {
//     let binary = '';
//     while (num > 0) {
//         binary = (num % 2) + binary;
//         num = Math.floor(num / 2);
//     }
//     return binary;
// }
// console.log(converdecimalToBinary(8));

// const ASCIIConverter = (str) => {
//     let asciiValues = [];  
//     for (let i = 0; i < str.length; i++) {
//         asciiValues.push(str.charCodeAt(i));
//     }
//     return asciiValues;
// }
// console.log(ASCIIConverter("A"));

// const countsetBitsbinary = (num) => {
//     let count = 0;
//     while (num > 0) {
//         if (num & 1) {
//             count++;
//         }
//         num = num >> 1;
//     }
//     return count;
// }
// console.log(countsetBitsbinary(13));

// const unionOfArrays = (arr1, arr2) => {
//     const set = new Set([...arr1, ...arr2]);
//     return Array.from(set);
// }
// console.log(unionOfArrays([1, 2, 3], [4, 5, 6]));

// const intersectionOfArrays = (arr1, arr2) => {
//     const set1 = new Set(arr1);
//     const intersection = arr2.filter(item => set1.has(item));
//     return intersection;
// }
// console.log(intersectionOfArrays([1, 2, 3], [4, 5, 6]));
// console.log(intersectionOfArrays([1, 2, 3, 4], [3, 4, 5, 6]));

// const allsubstrings = (str) => {
//     let substrings = [];
//     for (let i = 0; i < str.length; i++) {
//         for (let j = i + 1; j <= str.length; j++) {
//             substrings.push(str.slice(i, j));
//         }
//     }
//     return substrings;
// }
// console.log(allsubstrings("ab"));

// const countcharactersinEachword = (str) => {
//     const words = str.split(' ');
//     const characterCount = {};
//     words.forEach(word => {
//         characterCount[word] = word.length;
//     });
//     return characterCount;
// }
// console.log(countcharactersinEachword("Hello World"));

// const generateRandomnumber = (min, max) => {
//     return Math.floor(Math.random() * 10) + 1;
// }
// console.log(generateRandomnumber(1, 10));

// const removefalsyValues = (arr) => {
//     return arr.filter(Boolean);
// }
// console.log(removefalsyValues([0, 1, false, 2, '', 3, null, undefined, NaN, 4]));

// const swaptwoNumbers = (a, b) => {
//     [a, b] = [b, a];
//     return [a, b];
// }
// console.log(swaptwoNumbers(5, 10));


// const checkifstringcontainsonlydigits = (str) => {
//     return /^\d+$/.test(str);
// }
// console.log(checkifstringcontainsonlydigits("12345"));
// console.log(checkifstringcontainsonlydigits("123a45"));

// const replacecharactersinString = (str , replacementChar) => {
//     return str.replace(/./g, "1");
// }
// console.log(replacecharactersinString("Hello World 1S")); 