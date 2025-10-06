let startCount = 0;
let idInterval;

const countDownElement = document.getElementById("countDown");
const resetElement = document.getElementById("resetValue");

const startTimer = () => {
  clearInterval(idInterval);
  idInterval = setInterval(() => {
    countDownElement.innerText = startCount++;
  }, 1000);
};

const stopTimer = () => {
  clearInterval(idInterval);
};

const resetTimer = () => {
  startCount = 0;
  countDownElement.innerText = startCount;
  clearInterval(idInterval);
  resetElement.innerHTML = ""; 
};

const showStopVal = () => {
  const newpara = document.createElement("p");
  newpara.innerText = `The Stop Time is ${startCount}`;
  resetElement.appendChild(newpara);
};

const clearTimeVal = () => {
  resetElement.innerHTML = ""; 
};

document.querySelector(".start_btn").addEventListener("click", startTimer);
document.querySelector(".reset_btn").addEventListener("click", resetTimer);
document.querySelector(".stop_btn").addEventListener("click", stopTimer);
document.querySelector(".time_btn").addEventListener("click", showStopVal);
document.querySelector(".clear_btn").addEventListener("click", clearTimeVal);
