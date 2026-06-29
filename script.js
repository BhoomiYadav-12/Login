console.log("Start");
for(let i=0;i<5;i++){
 console.log(i);
}
console.log("End");

setTimeout(()=>{
    console.log("heyy!!")
},2000);

setInterval(()=>{
    console.log("Hellowww!!")
},1000);

let btn = document.getElementById("btn");
let output1 = document.getElementById("output1");
let output2 = document.getElementById("output2");
let output3 = document.getElementById("output3");
let output4 = document.getElementById("output4");

btn.addEventListener("click",()=>{
    setTimeout(()=>{
        output1.innerHTML=""+"Login Successfull!!"
    },1000)

    setTimeout(()=>{
        output2.innerHTML=""+"New Emails"
    },2000)

    setTimeout(()=>{
        output3.innerHTML=""+"Meeting in 10 mins"
    },3000)

    setTimeout(()=>{
        output4.innerHTML=""+"New Message"
    },4000)
});