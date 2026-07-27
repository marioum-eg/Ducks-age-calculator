console.log("JS is connected");
let birthYearInput = document.getElementById("birthYear");
let button = document.getElementById("submitBtn");
let result = document.getElementById("result");
button.addEventListener("click",function(){
    let birthYear = birthYearInput.value;
    if(birthYear === ""){
        result.textContent = "Please enter your birth year";
        return;
    }
    let age = 2026 - birthYear;
    if(age >= 15){
        result.textContent =  "Hey granny!! your age is " + age;
    }else{
        result.textContent = "Hey kiddo!! your age is "+ age;
    }
})