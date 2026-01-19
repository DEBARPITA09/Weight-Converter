const inputEl = document.getElementById("input");
inputEl.addEventListener("input",updateResults); //whenever the input changes then updateResults.

const errorEl = document.getElementById("error");
const resultEl = document.getElementById("result");

let errorTime; //to keep the error msg as long as wrong input given
let resultTime;

function updateResults(){
    if(inputEl.value<=0 || isNaN(inputEl.value))
    {
        errorEl.innerText = "Please Enter a valid weight";
        clearTimeout(); //this means any changes made to this function will reset the timeout to 2secs.
        errorTime = setTimeout(()=>{ 
            errorEl.innerText = ""; //after 2 seconds the error msg vanished.
            inputEl.value = "";
        },2000);
    }
    else 
    {
        resultEl.innerText = (+inputEl.value/2.2).toFixed(2); //+ sign converts the string value into a number
        clearTimeout(); //this means any changes we made inside this function will reset the timeout to again 2secs.
        resultTime = setTimeout(()=>{ 
            resultEl.innerText = "";
            inputEl.value = "";
        },2000);

    }
}

/*
we wrote this new way setTimeout bcz we need to understand ki jadi 1.2 achi mu 2 second haba purbaru 1.3 karideli input re, then sei 1,2 pain jou clear habara thanta seta ebe heijiba and 1.3 pain dekha haba au clear haba mess up heijiba. so, clear timeout mane jadi 1.2 pain timer chalichi mu se timer sariba purbaru 1.4 lekhideli then se timer cleared, and ya pain new timer start haba i.e au thare 2sec wala timer chaliba. then 2 sec end hela pare seta hatijiba.
*/