const text="Learn • Code • Conquer"

let i=0

function typing(){

if(i<text.length){

document.getElementById("typing").innerHTML+=text.charAt(i)

i++

setTimeout(typing,80)

}

}

if(document.getElementById("typing")){
typing()
}


function checkAnswer(button,correct){

if(correct){

button.style.background="green"

}
else{

button.style.background="red"

}

}