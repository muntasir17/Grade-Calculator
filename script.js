let scrollRevealOption = {
    distance: "15px",
    duration: 500,
};
ScrollReveal().reveal(".conta", {
    ...scrollRevealOption,
    origin: "top",
});
ScrollReveal().reveal(".conta", {
     ...scrollRevealOption,
     delay: 500,
});
let btn = document.querySelector(".btn");
let inp1 = document.querySelector(".inp1");
let inp2 = document.querySelector(".inp2");
let inp3 = document.querySelector(".inp3");
let inp4 = document.querySelector(".inp4");
let inp5 = document.querySelector(".inp5");
let inp6 = document.querySelector(".inp6");
let res = document.querySelector(".res");
btn.addEventListener("click",()=>{
let input1 = Number(inp1.value);
let input2 = Number(inp2.value);
let input3 = Number(inp3.value);
let input4 = Number(inp4.value);
let input5 = Number(inp5.value);
let input6 = Number(inp6.value);
if(input1 === + "" && input2 === + "" && input3 === + "" && input4 === + "" && input5 === + "" && input6 === + ""){
res.innerHTML = `Enter Number`;
}else{
let combinedNumber = input1 + input2 + input3 + input4 + input5 + input6;
let final = combinedNumber / 6;
if(final <= 32){
res.innerHTML = ` You got F `;
}else if(final >= 33 && final <= 60){
res.innerHTML = ` You got B `;
}else if(final >= 60 && final <= 80){
    res.innerHTML = ` You got A `;
}else if(final >= 85){
    res.innerHTML = `Congratulations You got A+ `;
}
}
});







