
var laoder=document.getElementById("preloader");
window.addEventListener("load",function(){
laoder.style.display="none";
});
setTimeout(() => {
    document.getElementById("preloader").style.display = "none";
    document.getElementById("website").style.display = "block";
  }, 2000);

function searchbutton()
{
let p=document.querySelector('.searchbar').value;
if(p=="info" || p=="Info"){
    window.open("info.html");
}
if(p=="contactdetails"){
    window.open("contactus.html");
}
}
function sleepbutton(){
let l=document.getElementById('sleepinput').value;
let r=parseInt(l);
let y=8-r;
let o=y;
if(y<0){
document.getElementById('outputsleep').innerHTML="good sleep";
}
else{
    document.getElementById('outputsleep').innerHTML="sleep is reqired the pending hrs="+o;
}
}
function timesubmit(){
    let d=document.getElementById('numberinput').value;
let g=parseInt(150);
let l=parseInt(d);
let y=g-l;
if (isNaN(y)) {
    alert("Please enter a valid number.");
    return;
}
if(y>0){
let p=y/60;
let u=parseFloat(p);
    document.getElementById('outtime').innerHTML="the remaing time="+y+"min"+"  in hr="+u;
    alert("complete it and reenter the time");
}
if(y<0){
let f=(-1)*(y);
let r=f/60;
let h=parseFloat(r);
    document.getElementById('outtime').innerHTML="the extra time you alloted to workout="+(f)+"min"+"   in hr="+h;
    alert("nice job");
}
}
function watersubmit(){
let a=document.getElementById('waterinput').value;
let h=parseInt(a);
let j=parseInt(14);
f=j-h;
if(f>0){
alert("you have not taken sufficient water");
    document.getElementById('outputwater').innerHTML="the no of glasseswater you need to drink="+f;
}
if(f<0){
let g=(-1)*f;
alert("good you have taken the more water");
document.getElementById('outputwater').innerHTML="the no of glasseswater you have taken in excess= "+g;
}
if(f==0){
    alert("drink water");
}
if(isNaN(f) || a<0){
    alert("enter the valid quantity");
}
}
function calculatebmi(){
    let a=document.getElementById('height').value;
    let b=document.getElementById('weight').value;
    let c=((b*2.205*703)/(144*a*a));
    document.getElementById('outputbmi').innerHTML="BMI="+c.toFixed(2);
    if(c<18.5){
    document.getElementById('outputbmi').innerHTML="BMI="+c.toFixed(2)+"<br> underweight";
    }
    if(c>=18.5 && c<=24.9)
    {
    document.getElementById('outputbmi').innerHTML="BMI="+c.toFixed(2)+"<br> normalweight";                    
    }
    if(c>=25.0 && c<=29.9)
    {
    document.getElementById('outputbmi').innerHTML="BMI="+c.toFixed(2)+"<br> overweight";
    }
    if(c>=30.0 && c<=34.9){
    document.getElementById('outputbmi').innerHTML="BMI="+c.toFixed(2)+"<br> Obese class I";
    }
    if(c>=35.0 && c<=39.9)
    {
    document.getElementById('outputbmi').innerHTML="BMI="+c.toFixed(2)+"<br> Obese class II";
    }
    if(c>=40){
    document.getElementById('outputbmi').innerHTML="BMI="+c.toFixed(2)+"<br> Obese class III";
    }
    }
    
    function portion() {
        let input = document.getElementById("waterinput").value;
        let meter = document.getElementById("outputmeter");
        
        let waterValue = parseFloat(input);
        if (!isNaN(waterValue) && waterValue >= 0 && waterValue <= 3700) {
            meter.value = waterValue;
        } else {
            alert("Please enter a valid amount between 0 and 3700 ml.");
        }
    }
    function send() {
        let exercises = document.getElementsByName('exercises'); 
        let selectedValue = "";
        for (let i = 0; i < exercises.length; i++) {
            if (exercises[i].checked) {
                selectedValue = exercises[i].value;
                break;
            }
        }
        switch (selectedValue) {
            case "1":
                document.getElementById("output5").innerText = "Cycle: 30min";
                break;
            case "2":
                document.getElementById("output5").innerText = "Walking: 60min or an hour";
                break;
            case "3":
                document.getElementById("output5").innerText = "Yoga: 60min or an hour";
                break;
            case "4":
                document.getElementById("output5").innerText = "Gym: 45min";
                break;
            case "5":
                document.getElementById("output5").innerText = "Zumba dance: 30min";
                break;
            default:
                document.getElementById("output5").innerText = "Others: 40min";
                break;
        }
    }
    
   
    