export let doctors = [
    {id:1, name:"Arun kumar", specialization:"Cardiologists", experience: "12 years", consultationFee: 500,img:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRvsxos7FSHIrjj3kRS8oJjI6wIoawwGjoyTTx4KqZzxQ&s=10"},
    {id:2, name:"Meena", specialization:"Dermatologists", experience: "11 years", consultationFee: 450,img:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTLHgXg-r55WCK5DVxNaMlTsiDpN5dG2WvDr3YLs3K5gg&s=10"},
    {id:3, name:"Ajin", specialization:"Endocrinologists", experience: "10 years", consultationFee: 400,img:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRvsxos7FSHIrjj3kRS8oJjI6wIoawwGjoyTTx4KqZzxQ&s=10"},
    {id:4, name:"Kaviya", specialization:"Gastroenterologists", experience: "8 years", consultationFee: 350,img:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTLHgXg-r55WCK5DVxNaMlTsiDpN5dG2WvDr3YLs3K5gg&s=10"},
    {id:5, name:"Abniya", specialization:"Neurologists", experience: "14 years", consultationFee: 500,img:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTLHgXg-r55WCK5DVxNaMlTsiDpN5dG2WvDr3YLs3K5gg&s=10"},
    {id:6, name:"Karthick", specialization:"Oncologists", experience: "5 years", consultationFee: 300,img:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRvsxos7FSHIrjj3kRS8oJjI6wIoawwGjoyTTx4KqZzxQ&s=10"},
    {id:7, name:"Karunya", specialization:"Pulmonologists", experience: "8 years", consultationFee: 350,img:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTLHgXg-r55WCK5DVxNaMlTsiDpN5dG2WvDr3YLs3K5gg&s=10"},
    {id:8, name:"Kanmani", specialization:"Pulmonologists", experience: "10 years", consultationFee: 400,img:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTLHgXg-r55WCK5DVxNaMlTsiDpN5dG2WvDr3YLs3K5gg&s=10"},
    {id:9, name:"Raja", specialization:"Rheumatologists", experience: "9 years", consultationFee: 350,img:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRvsxos7FSHIrjj3kRS8oJjI6wIoawwGjoyTTx4KqZzxQ&s=10"},
    {id:10, name:"Arul das", specialization:"Nephrologists", experience: "12 years", consultationFee: 500,img:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRvsxos7FSHIrjj3kRS8oJjI6wIoawwGjoyTTx4KqZzxQ&s=10"},
]

// export let selecteddoctor = 0;
// export function setselection(id){
//     selecteddoctor = id
// }
export let timeslot = ["09:00 AM","09:30 AM","10:00 AM","10:30 AM","11:00 AM","11:30 AM"];

export let appoinments = JSON.parse(localStorage.getItem("appoinmentarray"))  || [];
// export let appoinments = [{doctiorid : "1", date : "2026-11-13", time : "10:00 AM"}]
export let patient = JSON.parse(localStorage.getItem("forPatient")) || [] 
// export let patient = []
