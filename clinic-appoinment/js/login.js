let name1 = document.getElementById("name");
let password = document.getElementById("password");
let button = document.querySelector("button");
let found = true;

button.addEventListener("click",(event)=>{
    if(!validation()){
        event.preventDefault();
    }
})

function validation(){
    found = true
    if(name1.value ===""){
        name1.classList.add("error")
        found = false
    }
    else if(name1.value != "Admin-2026-14"){
        name1.classList.add("error")
        found = false
    }
    else{
        name1.classList.remove("error")
    }

    if(password.value === ""){
        password.classList.add("error")
        found = false
    }
    else if(password.value != "770878"){
        password.classList.add("error")
        found = false
    }
    else{
         password.classList.remove("error")
    }

    if(found === true){
       window.open("admin_management.html")
    }
}