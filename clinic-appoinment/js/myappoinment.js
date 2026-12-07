import { patient } from "./doctors.js";
import { appoinments } from "./doctors.js";

let loginbutton = document.getElementById("login")
let box = document.getElementById("box");
let old = box.innerHTML;

box.addEventListener("click",(e)=>{
    if(e.target.closest("#login")){
         validation();
    }
    if(e.target.closest("#exit")){
        box.id = "box";
        box.innerHTML = old;
    }
})
function validation(){
    let loginid = document.getElementById("loginid");
    const istrue = patient.some((id)=>
    id.patientno == loginid.value
    )
    
if(loginid.value != ""){
    if(istrue === true){
    loginid.classList.remove("error")
    console.log(istrue)
    login();
    
}
    else{
    loginid.classList.add("error")
    console.log(istrue)
    }
}
else{
    loginid.classList.add("error")
}


}
function login(){
     let loginid = document.getElementById("loginid");
     
     box.innerHTML = " "
     box.id = "box1"
    box.innerHTML = patient.filter((details)=>
        details.patientno == loginid.value
    ).map((x)=>{
        return `<button id="exit" class="btn btn-white">
        <i class="fa-solid fa-arrow-right-from-bracket"></i>
       </button>
<div class="d-flex justify-content-between align-items-center">
            <span>
            <small>Booking ID</small>
            <p>${x.patientno}</p>
            </span>
            <span>
                <p id="status" class="p-1 px-2 text-white">${x.status}</p>
            </span>
    </div>
       <hr>
       <p class="h4 lh-1"><b>Dr.${x.doctor}</b></p>
       <p>${x.specialization}</p>
       <div class="d-flex justify-content-around">
        <div class=" p-2 square">
            <small>date</small>
         <p class="h4">${x.date}</p>
       </div>
      
       <div class=" p-2 square">
        <small>time</small>
        <p class="h4">${x.time}</p> 
       </div>
       </div>
       <br>
       <button class="w-100 py-2 border-1 border-danger text-danger" id="cancelbtn""><b>Cancel Appoinment</b></button>`
       
           
    }).join("");
            let status = document.getElementById("status");
        let cancelbtn = document.getElementById("cancelbtn");

    if(status.textContent == "canceled"){
            status.style.backgroundColor = "red"
            cancelbtn.remove();
        }
    else if(status.textContent == "completed"){
         status.style.backgroundColor = "blue"
            cancelbtn.remove();
    }
    else{
        status.style.backgroundColor = "green"
    }
    
    cancelbtn.addEventListener("click",cancel)
    console.log(patient)
    console.log(appoinments)
      function cancel(){
        if(!confirm("Are you sure you want to cancel this appointment?")){
            return
        }
        else{
    
        let appindex = appoinments.findIndex(x=>
            x.patientno == loginid.value
        )
        appoinments.splice(appindex,1);
        
        let patientobject = patient.find(x=>
            x.patientno == loginid.value
        );
        if(patientobject){
            patientobject.status = "canceled"
        }
        // let patientindex = patient.findIndex(x=>
        //     x.patientno == loginid.value
        // )
        // patient.splice(patientindex,1);
        console.log(patient)
        console.log(appoinments)
        
        localStorage.setItem("appoinmentarray",JSON.stringify(appoinments))
        localStorage.setItem("forPatient",JSON.stringify(patient))
        console.log(patientobject)
        console.log(appindex)
        status.textContent = patientobject.status;
        
        status.style.backgroundColor = "red"
        cancelbtn.remove();
        console.log("cancel");
        }
        setTimeout(()=>{
            window.close("myappoinment.html")
            
        },3000)
        
    }  
        
}
