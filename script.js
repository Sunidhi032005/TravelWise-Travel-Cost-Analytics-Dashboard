function login(){
    let name = document.getElementById("name").value;
    if(name==="") return alert("Enter your name");
    localStorage.setItem("student",name);
    window.location.href="planner.html";
}

document.addEventListener("DOMContentLoaded",()=>{
    let user = localStorage.getItem("student");
    let w = document.getElementById("welcome");
    if(w && user) w.innerText = "Welcome " + user;
});

function generatePlan(){
    let place = document.getElementById("place").value;
    let budget = document.getElementById("budget").value;
    let days = document.getElementById("days").value;

    if(!place || !budget || !days){
        alert("Fill all fields");
        return;
    }

    document.getElementById("loader").style.display="block";
    document.getElementById("output").innerHTML="";
    document.getElementById("card").style.display="none";

    setTimeout(()=>{
        document.getElementById("loader").style.display="none";
        document.getElementById("card").style.display="block";

        document.getElementById("photo").src =
        "https://source.unsplash.com/600x400/?" + place;

        let hotel = budget*0.4;
        let food = budget*0.3;
        let travel = budget*0.2;
        let misc = budget*0.1;

        document.getElementById("output").innerHTML = `
        <b>💸 Budget Breakdown</b><br>
        Hotel: ₹${hotel}<br>
        Food: ₹${food}<br>
        Travel: ₹${travel}<br>
        Misc: ₹${misc}<br><br>

        <b>🗺 Itinerary</b><br>
        Day 1: Arrival + Local sightseeing<br>
        Day 2: Major attractions + Food streets<br>
        Day 3: Culture + Shopping<br><br>

        <b>🎒 Packing:</b> ID, charger, power bank, medicines<br>
        <b>🛡 Safety:</b> Stay connected, avoid unsafe areas
        `;
    },1500);
}

function downloadPDF(){
    window.print();
}



