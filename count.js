const counter=document.querySelector("#count")
const decrease=document.querySelector("#decr")
const reset=document.querySelector("#res")
const increase=document.querySelector("#inc")

let star=0
increase.addEventListener("click",()=>{
star++

counter.innerHTML=star
if(star==10)
{
    counter.style.color="red"
}else{
    counter.style.color="black"
}
})
decrease.addEventListener("click",()=>{

if(star>0)
{
star--

counter.innerHTML=star
}else{ 
    alert("0 ma dhafi karo")
}
if(star==10)
{
    counter.style.color="red"
}else{
    counter.style.color="black"
}
})

reset.addEventListener("click",()=>{
star=0
counter.innerHTML=star
})
