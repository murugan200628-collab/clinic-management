import { doctors } from "./doctors.js";
import { timeslot } from "./doctors.js";
import { appoinments } from "./doctors.js";


let open = true;
let appoinmenttime ;
let doctorsname = document.getElementById("doctorsname");
let button = document.getElementById("button");
doctorsname.innerHTML=`<option value="">Select a doctor</option>
${doctors.map((doctorn)=>{
    return`
    <option value="${doctorn.id}">${doctorn.name}</option>
    `;
}).join("")}
`;



doctorsname.addEventListener("change",()=>{
    let docid = Number(doctorsname.value);
    let textarea = document.getElementById("textarea");
    let datediv = document.getElementById("datediv");
    textarea.innerHTML = doctors.filter((x)=>{
       return x.id === docid
    }).map((selectedDoctor)=>{
        return`
        <div>specialization : ${selectedDoctor.specialization}</div>
        <div>consultationFee : ₹${selectedDoctor.consultationFee}</div>
        <div>experience : ${selectedDoctor.experience}</div>
        `
    }).join(" ")
    datediv.innerHTML = `
    <label for="" class="form-label">Select Date :</label>
    <input type="date" id="date" class="form-control">`
    settimeing();
})


function settimeing(){
    let today = new Date().toLocaleDateString("en-CA");
    let selectteddate = document.getElementById("date");
    let timediv = document.getElementById("timediv")
    selectteddate.addEventListener("change",()=>{
    
    if(selectteddate.value != "" && doctorsname.value != ""){
        if(selectteddate.value >= today){
            let docid = Number(doctorsname.value);
            let appoinmentdate = selectteddate.value;
            const result = timeslot.map((time)=>{
                const isBooked = appoinments.some((appoinment)=>
                   appoinment.doctiorid ==  docid && appoinment.date ==  appoinmentdate && appoinment.time == time

                );
                return {
                    time1 : time,
                    status : isBooked ? "booked" : "available"
                }
            })
           console.log(selectteddate.value)
           console.log(docid)
           console.log(result)
             if(open === true){
                open = false;
            let label = document.createElement("label");
            label.textContent = "Select time :";
            label.classList = "form-label";
            timediv.appendChild(label);
            let br = document.createElement("br")
            timediv.appendChild(br)
            let select = document.createElement("select");
            select.classList.add("form-control")
            select.classList.add("select_time")
            timediv.appendChild(select)
             }
             
            
            let select = document.querySelector(".select_time")
            select.innerHTML = result.filter((x)=>
               x.status === "available"
            ).map((time)=>{
                return`
                <option value="${time.time1}">${time.time1}</option>
                `
            }).join("")
            
        
           }
        else{
            timediv.innerHTML = " ";
            open = true;
        }
    }
    else{
         timediv.innerHTML = " ";
         open = true;
    }
    
})
}

