var input = document.getElementById("input");
var sec = 0;
var minute = 0;
var timerId;
var isRunning = false;
document.getElementById("result").classList.add("none");

const sentences = [
  "The quick brown fox jumps over the lazy dog",
  "Learning JavaScript is fun and challenging at the same time",
  "I enjoy walking in the park during early mornings",
  "Typing speed improves with consistent daily practice",
  "She sells seashells by the seashore every summer",
  "A journey of a thousand miles begins with a single step",
  "Creativity is intelligence having fun in every task",
  "Technology is evolving faster than ever before",
  "Reading books expands your knowledge and imagination",
  "Consistency and patience are key to mastering any skill"
];
var randIdx = Math.floor(Math.random()*sentences.length)
document.getElementById("sentence").innerText = sentences[randIdx]
var sentence = document.getElementById("sentence").innerText;

function timer(){
    sec++;
    if(sec >= 60){
        sec = 0;
        minute++;
    }
}

function check(){
    if(input.value === sentence){
        clearInterval(timerId);
        const totalMinutes = minute + sec/60;
        const totalChars = input.value.length;
        const wpm = ((totalChars / 5) / totalMinutes).toFixed(0);
        document.getElementById("result").classList.remove("none");
        document.getElementById("result").innerText = `🎯 Your WPM is ${wpm}`;
        }
}
function reset(){
    clearInterval(timerId);
    sec = 0;
    minute = 0;
    input.value = "";
    isRunning = false;
    document.getElementById("result").innerText = ""
    document.getElementById("result").classList.add("none");
    window.location.href = "index.html"
}


input.addEventListener("input", () => {
    if(!isRunning){
        timerId = setInterval(timer, 1000);
        isRunning = true;
    }
    check();
});

document.getElementById("resetBtn").addEventListener("click", reset);
