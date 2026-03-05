function showForm(){

document.getElementById("landing").style.display="none";
document.getElementById("formPage").style.display="flex";

}

function startGame(){

document.getElementById("formPage").style.display="none";
document.getElementById("game").style.display="flex";

}

function chooseRed(){

document.getElementById("game").style.display="none";

let result=document.getElementById("result");

result.style.display="flex";

document.getElementById("resultText").innerText="❌ خسرت";

}

function chooseBlue(){

document.getElementById("game").style.display="none";

let result=document.getElementById("result");

result.style.display="flex";

document.getElementById("resultText").innerText="🎉 ربحت معلومة هامة تحية هوارية اجمل وحدة في العالم🎉";

}