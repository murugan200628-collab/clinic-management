import { patient } from "./doctors.js";
import { doctors } from "./doctors.js";
console.log(patient)

let doctor = document.getElementById("doctor");
doctor.innerHTML = `<option value="">select a doctor</option>
${doctors.map((x)=>{
    return `
    <option value="${x.name}">${x.name}</option>
    `
})}`

let today = new Date().toLocaleDateString("en-CA")
let tabel = document.querySelector("table");
main()
function main(){
    tabel.innerHTML = `
        <tr id="heading">
            <th>ID</th>
            <th>Patient</th>
            <th>Doctor</th>
            <th>Time</th>
            <th>Status</th>
            <th>Action</th>
        </tr>
        ${patient.map((x)=>{
            return`
             <tr data-patientno=${x.patientno} class="data">
            <td>${x.patientno}</td>
            <td>${x.patientname}</td>
            <td>DR.${x.doctor}</td>
            <td>${x.time}</td>
            <td id="status">${x.status}</td>
            <td>
                <button class="button btn btn-success" ${x.status === "confirmed" || x.status === "completed" || x.status === "canceled"? "disabled": ""} data-action = "confirmed">confirm</button>
                <button class="button btn btn-danger" ${x.status === "completed" || x.status === "canceled"? "disabled": ""} data-action = "canceled">cancel</button>
                <button class="button btn btn-primary" ${x.status === "pending" || x.status === "completed" || x.status === "canceled"? "disabled" : ""} data-action = "completed">completed</button>
            </td>
        </tr>
            `
        }).join("")}
`;
}
let search = document.getElementById("search");
let doctorname = document.getElementById("doctor");
let date = document.getElementById("date");
let status = document.getElementById("status");

search.addEventListener("input",filterpatient);
doctor.addEventListener("change",filterpatient);
date.addEventListener("change",filterpatient);
status.addEventListener("change",filterpatient);

function filterpatient(){
// let doctorname = document.getElementById("doctor").value;
// let date = document.getElementById("date").value;;
// let status = document.getElementById("status").value;

    
    tabel.innerHTML = `
     <tr id="heading">
            <th>ID</th>
            <th>Patient</th>
            <th>Doctor</th>
            <th>Time</th>
            <th>Status</th>
            <th>Action</th>
        </tr>
        ${patient.filter((x)=>
       (search.value === "" || x.patientname.includes(search.value) || x.patientno.includes(search.value)) &&
       (doctorname.value === "" || x.doctor.includes(doctorname.value)) &&
       (date.value ==="" || x.date.includes(date.value)) &&
       (status.value === "" || x.status.includes(status.value))
    ).map((x)=>{
         return`
             <tr data-patientno=${x.patientno} class="data">
            <td>${x.patientno}</td>
            <td>${x.patientname}</td>
            <td>DR.${x.doctor}</td>
            <td>${x.time}</td>
            <td id="status">${x.status}</td>
            <td>
                <button class="button btn btn-success" ${x.status === "confirmed" || x.status === "completed" || x.status === "canceled"? "disabled": ""} data-action = "confirmed">confirm</button>
                <button class="button btn btn-danger" ${x.status === "completed" || x.status === "canceled"? "disabled": ""} data-action = "canceled">cancel</button>
                <button class="button btn btn-primary" ${x.status === "pending" || x.status === "completed" || x.status === "canceled"? "disabled" : ""} data-action = "completed">completed</button>
            </td>
        </tr>
            `
    }).join("")}
        `
}
tabel.addEventListener("click",(e)=>{
    let button = e.target.closest("button");
    if(!button) return;
    let action = button.dataset.action;
    let row = button.closest("tr");
    let patientnumber = row.dataset.patientno;
    console.log(patientnumber);
        let change = patient.find((x)=>
        x.patientno == patientnumber
        )
    if(action === "confirmed"){
        if(change){
            change.status = "confirmed"
            
            filterpatient()
        }
       
    } 
    else if(action === "completed"){
            change.status = "completed"
            filterpatient()
        }
    else{
        change.status = "canceled"
        filterpatient()
    }
    localStorage.setItem("forPatient",JSON.stringify(patient))
    
})
