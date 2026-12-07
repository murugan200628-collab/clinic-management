import { appoinments } from "./doctors.js";
import { doctors } from "./doctors.js";
import { patient } from "./doctors.js";

let submit = document.getElementById("button");
let check = true;


submit.addEventListener("click",(event)=>{
    if(!formvalidation()){
         event.preventDefault();
    }
    else{
        confirmAppoinment();
    }
   
    
})

function formvalidation(){
let name = document.getElementById("name");
let age = document.getElementById("age");
let gender = document.getElementById("gender");
let phone = document.getElementById("phone");
let email = document.getElementById("email");
let doctorsname = document.getElementById("doctorsname");
let selecteddate = document.getElementById("date");

check = true;

let namevalue = name.value.trim();
if(namevalue != ""){
    success(name)
}
else{
    check = false;
    error(name)
}
let agevalue = age.value;
if(agevalue !="" && agevalue <= 120){
    success(age)
}
else{
    check = false;
    error(age)
}
let gendervalue = gender.value;
if(gendervalue != ""){
    success(gender);
}
else{
    check = false;
    error(gender);
}

let phonenumber = phone.value;
if(phonenumber !="" && phonenumber.length == 10){
    success(phone)
}
else{
    check = false;
    error(phone)
}

let emailvalue = email.value;
if(emailvalue != "" && emailvalue.includes("@") && emailvalue.includes(".")){
    let ina = emailvalue.indexOf("@");
    let dot = emailvalue.lastIndexOf(".")
    let len = emailvalue.length
    if(dot>ina && dot != (ina+1) && dot != (len-1)){
        let result = emailvalue.split("@");
        let dotresult = emailvalue.split(".");
        // console.log(result.length)
        if(ina != 0 && result.length == 2 ){
            success(email)
        }
        else{
            check = false;
            error(email)
        }
    }
    else{
        check = false;
        error(email)
    }
}
else{
    check = false;
    error(email)
}
let doctorsnamevalue = doctorsname.value;
if(doctorsnamevalue != ""){
    success(doctorsname)
}
else{
    check = false;
    error(doctorsname)
}


let todays = new Date().toLocaleDateString("en-CA")

let select = selecteddate.value;
// console.log(todays)
// console.log(select)
if(select == ""){
    check = false;
    error(selecteddate)
}
else if(select < todays){
    check = false;
    error(selecteddate)
}
else {
    success(selecteddate)
}

console.log(patient)



// console.log(button.value)
return check

}

function error(element){
    element.classList.add("error")
   
}
function success(element){
   
    element.classList.remove("error")
    
}



function confirmAppoinment(){
    let body = document.querySelector(".main");
    let form = document.querySelector("form");
    let selecttime = document.querySelector(".select_time").value;
    let name = document.getElementById("name").value;
    let age = document.getElementById("age").value;
    let gender = document.getElementById("gender").value;
    let phone = document.getElementById("phone").value;
    let email = document.getElementById("email").value;
    let doctorid = Number(document.getElementById("doctorsname").value);
    let selecteddate = document.getElementById("date").value;
    
    

    
    form.style.display = "none";
    
   
    let div = document.createElement("div")
    div.classList = "details_form"
    body.appendChild(div);
    let details = document.createElement("div")
    details.classList = "details";
    div.appendChild(details)
    let doctorname = doctors.filter((x)=>{
        return x.id == doctorid
    }).map((x)=>{
       return x.name
    })
    let department = doctors.filter((x)=>{
        return x.id == doctorid
    }).map((x)=>{
       return x.specialization
    })
    let fee = doctors.filter((x)=>{
        return x.id == doctorid
    }).map((x)=>{
       return x.consultationFee
    })
    // let today = new Date();
    

    
    
    details.innerHTML = `
    <h3 class="heading">APPOINTMENT SUMMERY <h3>
    <hr>
    <p>Patient:     ${name}</p>
    <p>Doctor:      ${doctorname}</p>
    <p>Department:  ${department}</p>
    <p>Date:        ${selecteddate}</p>
    <p>Time:        ${selecttime}</p>
    <p>Fee:         ₹${fee}</p>
    
    <button class="confirm_button">Confirm Appoinment</button>
`;
let confirmbutton = document.querySelector(".confirm_button")
        confirmbutton.addEventListener("click",()=>{
            confirmbutton.disabled = true;
            let today = new Date();
            let totelpatient = localStorage.getItem("lastPatient");
            let lastid = Number(totelpatient)+1;
            let patientID = `PPN-${today.getFullYear()}${today.getDate()}${(today.getMonth()+1)}-${lastid}`;
            localStorage.setItem("lastPatient", lastid)
            let appoinment = {doctiorid : String(doctorid), date : selecteddate, time: selecttime, patientno : String(patientID)}
            let myAppoinment = {doctiorid : String(doctorid), patientno : String(patientID), doctor : doctorname, specialization : department, date : selecteddate, time : selecttime, status : "pending", patientname : name}
            appoinments.push(appoinment);
            patient.push(myAppoinment);
            console.log(appoinments);
            confirm("Patient ID "+patientID);
            localStorage.setItem("appoinmentarray",JSON.stringify(appoinments))
            localStorage.setItem("forPatient",JSON.stringify(patient))
            window.history.back();
           
            
        })


}

