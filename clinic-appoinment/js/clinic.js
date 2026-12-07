import { doctors } from "./doctors.js";

let doctorcard = document.getElementById("doctorcard");
doctorcard.innerHTML = doctors.map((doctordetails)=>{
    return`
    <div class="doctors1">
            <img src="${doctordetails.img}" alt="" class ="image">
             <div class="details">
             <h3>${doctordetails.name}</h3>
            <p>Specialization : ${doctordetails.specialization}</p>
            <p>Experiecne : ${doctordetails.experience}</p>
            <p>Consultation Fee : ₹${doctordetails.consultationFee}</p>
        </div>
        </div>
        `
}).join("");

let button = document.getElementById("button");
button.addEventListener("click",()=>{
        
        // window.open()
    window.location.href ="appoinment.html"
        
    })
    let myAppoinment = document.getElementById("myAppoinment")
    myAppoinment.addEventListener("click",()=>{
        window.location.href ="myappoinment.html"
    })



let search = document.getElementById("search");
search.addEventListener("input",()=>{
    if(search.value === ""){
        doctorcard.innerHTML = doctors.map((doctordetails)=>{
    return`
    <div class="doctors1">
            <img src="${doctordetails.img}" alt="" class ="image">
             <div class="details">
             <h3>${doctordetails.name}</h3>
            <p>Specialization : ${doctordetails.specialization}</p>
            <p>Experiecne : ${doctordetails.experience}</p>
            <p>Consultation Fee : ₹${doctordetails.consultationFee}</p>
        </div>
        </div>
        `
}).join("");
    }
    else{
        doctorcard.innerHTML = doctors.filter((x)=>
        x.name.toLocaleLowerCase().includes(search.value.toLocaleLowerCase()) || x.specialization.toLocaleLowerCase().includes(search.value.toLocaleLowerCase())
        ).map((doctordetails)=>{
    return`
    <div class="doctors1">
            <img src="${doctordetails.img}" alt="" class ="image">
             <div class="details">
             <h3>${doctordetails.name}</h3>
            <p>Specialization : ${doctordetails.specialization}</p>
            <p>Experiecne : ${doctordetails.experience}</p>
            <p>Consultation Fee : ₹${doctordetails.consultationFee}</p>
        </div>
        </div>
        `
}).join("");
    }
})
