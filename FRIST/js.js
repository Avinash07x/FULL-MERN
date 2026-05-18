setTimeout(() => {
  console.log('timeout');
}, 5000);


// let timer1 = 0;
// setInterval(() => {
//   timer1++;
//   console.log(`${timer1} second`);
// }, 1000);

// let timer1 = 0;
// const interval = setInterval(() => {
//   timer1++;
//   console.log(`${timer1} second`);
//   if (timer1 === 15) {
//     clearInterval(interval);
//     console.log("Timer stopped at 15 seconds");
//   }
// }, 1000);

// function showWatch() {
//   setInterval(() => {
//     let now = new Date();
//     let hours = now.getHours();
//     let minutes = now.getMinutes();
//     let seconds = now.getSeconds();

//     // 2 digit format
//     hours = hours < 10 ? "0" + hours : hours;
//     minutes = minutes < 10 ? "0" + minutes : minutes;
//     seconds = seconds < 10 ? "0" + seconds : seconds;

//     console.log(`${hours}:${minutes}:${seconds}`);
//   }, 1000);
// }
// showWatch();


