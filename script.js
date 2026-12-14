function updateclock() {
    const clock=document.getElementById('clock');

    if(clock){
        clock.innerHTML=new Date().toLocaleTimeString();
    }
}

updateclock();
setInterval(updateclock, 1000);
// =======================ROVER DATA=======================
const rovers=[

    { id :"R-01",Zone:"Library",status:"online",battery:92, temperature:32, distance:2.4},
    {id :"R-02",Zone:"Admin_Block", status:"online", battery:85,temperature:42,distance:1.4},
    { id :"R-03",Zone:"R&D block",status:"online",battery:18,temperature:22,distance:3.4},
    { id :"R-04",Zone:"Sport block",status:"offline",battery:89,temperature:40,distance:0.4},
    { id :"R-05",Zone:"Food court",status:"offline",battery:99,temperature:32,distance:5.4},
    { id :"R-06",Zone:"Hostel block",status:"online",battery:82,temperature:32,distance:6.4},
]


// upate the kpi card data


function updateDashboard(){
 //###########
// change onile count
///##################
const online=rovers.filter((rover)=>rover.status==="online").length;
const onlineCount=document.getElementById("online-count");
onlineCount.textContent=online+" / "+rovers.length;
//###########
// calutae average battery
//###########
const totalBattery=rovers.reduce((sum,rover)=>sum+rover.battery,0);
const average=(totalBattery/rovers.length);
const averageBattery=document.getElementById("average-battery");
averageBattery.textContent=Math.round(average)+" % ";
//###########
// calculate alert count.
//###########
const alertCount=rovers.reduce((count,rover)=>{
    return count+
   (rover.battery<20 ? 1:0)+
    (rover.temperature>35 ? 1:0)+
    (rover.distance>2 ? 1:0);
},0)
const alertElement=document.getElementById("alert");
alertElement.textContent=alertCount;
//###########
// calutae average distance
//###########
const totalDistance=rovers.reduce((sum,rover)=>sum+rover.distance,0);
const average_distance=(totalDistance/rovers.length);
const distance_average=document.getElementById("distance");
distance_average.textContent=Math.round(average_distance) + "  km";


}

updateDashboard();

// **--**--****--**--**
//Render Fleet Data.
// **--**--****--**--**
function renderFleet(rovers){
const fleetBody=document.getElementById("fleet-body");
fleetBody.innerHTML = "";
for(let rover of rovers){
    const row=document.createElement("tr");

    row.innerHTML = `<td>${rover.id}</td>
    <td>${rover.Zone}</td>
     <td>${rover.status}</td>
      <td>${rover.battery} %</td>
       <td>${rover.temperature} ℃</td>
    `
    fleetBody.appendChild(row);
    }
}
renderFleet(rovers);

// **--**--****--**--**
//Render Fleet Data by search
// **--**--****--**--**

document.getElementById("rover-search").addEventListener("input", function(){
const searchText = this.value.toLowerCase();
const filteredRovers= rovers.filter(function (rover){
    return rover.id.toLowerCase().includes(searchText);
})
renderFleet(filteredRovers);
});