import { doctors } from "./doctors.js";
import { patient } from "./doctors.js";

let today = new Date().toLocaleDateString("en-CA");
let todays_date = document.getElementById("todays_date");
todays_date.textContent = today

let count = document.getElementById("doctorscount");
count.textContent = patient.length;

let appoinment = document.getElementById("appoinment");
let appoinmentCount = patient.filter((appoinment)=>
appoinment.date === today && appoinment.status != "canceled"
)
appoinment.textContent = appoinmentCount.length;

let status = document.getElementById("status");
status.textContent = patient.filter((pendindStatus)=>
    pendindStatus.status === "pending"
).length

let All = document.getElementById("All");
let confirmed_app = document.getElementById("confirmed_app");
let pending_app = document.getElementById("pending_app");
let completed_app = document.getElementById("completed_app")

All.textContent = `All ${patient.filter((x)=>
    x.date === today && x.status != "canceled"
).length}`;
confirmed_app.textContent = `Conformed ${patient.filter((x)=>
    x.date === today && x.status === "confirmed"
).length}`;
pending_app.textContent = `Pending ${
    patient.filter((x)=>
    x.date === today && x.status === "pending"
).length
}`;
completed_app.textContent = `Completed ${ patient.filter((x)=>
    x.date === today && x.status === "completed"
).length}`
All.addEventListener("click",main)

confirmed_app.addEventListener("click",()=>{
    appoinments_for_today.innerHTML = patient.filter((appoinment)=>
appoinment.date === today && appoinment.status === "confirmed"
).map((display)=>{
    return`
     <div id="one" class="px-4">
                <p class="h4">${display.time}</p>
                <div class="d-flex align-items-center gap-3">
                    <div id="first">M</div>
                    <p class="h4">${display.patientname}</p>
                </div>
                <p class="h4">DR. ${display.doctor}</p>
                <p class="status px-3 py-1">${display.status}</p>
            </div>
    `
}
).join("");
})

pending_app.addEventListener("click",()=>{
    appoinments_for_today.innerHTML = patient.filter((appoinment)=>
appoinment.date === today && appoinment.status === "pending"
).map((display)=>{
    return`
     <div id="one" class="px-4">
                <p class="h4">${display.time}</p>
                <div class="d-flex align-items-center gap-3">
                    <div id="first">M</div>
                    <p class="h4">${display.patientname}</p>
                </div>
                <p class="h4">DR. ${display.doctor}</p>
                <p class="status px-3 py-1">${display.status}</p>
            </div>
    `
}
).join("");
})

completed_app.addEventListener("click",()=>{
     appoinments_for_today.innerHTML = patient.filter((appoinment)=>
appoinment.date === today && appoinment.status === "completed"
).map((display)=>{
    return`
     <div id="one" class="px-4">
                <p class="h4">${display.time}</p>
                <div class="d-flex align-items-center gap-3">
                    <div id="first">M</div>
                    <p class="h4">${display.patientname}</p>
                </div>
                <p class="h4">DR. ${display.doctor}</p>
                <p class="status px-3 py-1">${display.status}</p>
            </div>
    `
}
).join("");
})

function  main(){
    let appoinments_for_today = document.getElementById("appoinments_for_today");

    appoinments_for_today.innerHTML = appoinmentCount.map((display)=>{
    return`
     <div id="one" class="px-4">
                <p class="h4">${display.time}</p>
                <div class="d-flex align-items-center gap-3">
                    <div id="first">${String(display.patientname)[0]}</div>
                    <p class="h4">${display.patientname}</p>
                </div>
                <p class="h4">DR. ${display.doctor}</p>
                <p class="status px-3 py-1">${display.status}</p>
            </div>
    `
}
).join("");
}
 
main()



console.log(patient)