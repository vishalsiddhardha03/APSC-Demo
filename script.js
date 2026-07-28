// =======================================
// LOGIN PROTECTION
// =======================================

if (sessionStorage.getItem("isLoggedIn") !== "true") {

    window.location.href = "login.html";

}
// =======================================
// APSC LAND MANAGEMENT SYSTEM
// script.js
// =======================================

// -----------------------------
// Global Variables
// -----------------------------

let editingIndex = -1;

let landRecords = JSON.parse(localStorage.getItem("landRecords")) || [

{
id:"LAND001",
district:"Guntur",
city:"Mangalagiri",
survey:"124/A",
category:"Government",
area:"4.5 Acres",
status:"Used",
lat:16.3067,
lng:80.4365
},

{
id:"LAND002",
district:"Krishna",
city:"Vijayawada",
survey:"441/C",
category:"Commercial",
area:"2.1 Acres",
status:"Unused",
lat:16.5062,
lng:80.6480
},

{
id:"LAND003",
district:"Visakhapatnam",
city:"Vizag",
survey:"611/B",
category:"Industrial",
area:"6.7 Acres",
status:"Disputed",
lat:17.6868,
lng:83.2185
},

{
id:"LAND004",
district:"Tirupati",
city:"Tirupati",
survey:"811/C",
category:"Agriculture",
area:"12 Acres",
status:"Reserved",
lat:13.6288,
lng:79.4192
},

{
id:"LAND005",
district:"Nellore",
city:"Kavali",
survey:"199/F",
category:"Private",
area:"3.8 Acres",
status:"Used",
lat:14.4426,
lng:79.9865
}

];

// -----------------------------
// Save Local Storage
// -----------------------------

function saveData(){

localStorage.setItem(
"landRecords",
JSON.stringify(landRecords)
);

}

// -----------------------------
// Badge
// -----------------------------

function badge(status){

switch(status){

case "Used":
return '<span class="badge bg-success">Used</span>';

case "Unused":
return '<span class="badge bg-warning text-dark">Unused</span>';

case "Reserved":
return '<span class="badge bg-info">Reserved</span>';

case "Disputed":
return '<span class="badge bg-danger">Disputed</span>';

default:
return status;

}

}
// =======================================
// DASHBOARD UPDATE
// =======================================

function updateDashboard() {

    document.getElementById("totalLands").textContent = landRecords.length;

    document.getElementById("districtCount").textContent =
        [...new Set(landRecords.map(item => item.district))].length;

    document.getElementById("cityCount").textContent =
        [...new Set(landRecords.map(item => item.city))].length;

    document.getElementById("govCount").textContent =
        landRecords.filter(item => item.category === "Government").length;

    document.getElementById("privateCount").textContent =
        landRecords.filter(item => item.category === "Private").length;

    document.getElementById("mappedCount").textContent =
        landRecords.length;

    document.getElementById("pendingCount").textContent =
        landRecords.filter(item => item.status === "Reserved").length;

    document.getElementById("landValue").textContent =
        "₹ " + (landRecords.length * 28) + " Cr";

}

// -----------------------------
// Render Table
// -----------------------------

function renderTable(records=landRecords){

const tbody=document.getElementById("landTableBody");

tbody.innerHTML="";

records.forEach((land,index)=>{

tbody.innerHTML+=`

<tr>

<td>${land.id}</td>

<td>${land.district}</td>

<td>${land.city}</td>

<td>${land.survey}</td>

<td>${land.category}</td>

<td>${land.area}</td>

<td>${badge(land.status)}</td>

<td>

<button
class="btn btn-success btn-sm me-1"
onclick="viewRecord(${index})">

<i class="fa fa-eye"></i>

</button>

<button
class="btn btn-warning btn-sm me-1"
onclick="editRecord(${index})">

<i class="fa fa-edit"></i>

</button>

<button
class="btn btn-danger btn-sm"
onclick="deleteRecord(${index})">

<i class="fa fa-trash"></i>

</button>

</td>

</tr>

`;

});

saveData();

updateDashboard();

}
// =======================================
// EDIT RECORD
// =======================================

function editRecord(index){

editingIndex=index;

const land=landRecords[index];

document.getElementById("district").value=land.district;
document.getElementById("city").value=land.city;
document.getElementById("survey").value=land.survey;
document.getElementById("category").value=land.category;
document.getElementById("area").value=land.area;
document.getElementById("status").value=land.status;

new bootstrap.Modal(
document.getElementById("addModal")
).show();

}

// =======================================
// DELETE RECORD
// =======================================

function deleteRecord(index){

if(confirm("Are you sure you want to delete this record?")){

landRecords.splice(index,1);

renderTable();

refreshMap();

updateCharts();

showToast("Record Deleted");

}

}

// =======================================
// VIEW RECORD
// =======================================

function viewRecord(index){

const land=landRecords[index];

document.getElementById("viewContent").innerHTML=`

<table class="table table-bordered">

<tr>

<th width="35%">Land ID</th>

<td>${land.id}</td>

</tr>

<tr>

<th>District</th>

<td>${land.district}</td>

</tr>

<tr>

<th>City</th>

<td>${land.city}</td>

</tr>

<tr>

<th>Survey No</th>

<td>${land.survey}</td>

</tr>

<tr>

<th>Category</th>

<td>${land.category}</td>

</tr>

<tr>

<th>Area</th>

<td>${land.area}</td>

</tr>

<tr>

<th>Status</th>

<td>${badge(land.status)}</td>

</tr>

</table>

`;

new bootstrap.Modal(
document.getElementById("viewModal")
).show();

}

// =======================================
// CLEAR FORM
// =======================================

function clearForm(){

district.value="";
city.value="";
survey.value="";
area.value="";

category.selectedIndex=0;
status.selectedIndex=0;

editingIndex=-1;

}
// =======================================
// SEARCH
// =======================================

document.getElementById("searchInput")
.addEventListener("keyup",searchRecords);

document.getElementById("searchBtn")
.addEventListener("click",searchRecords);

function searchRecords(){

const keyword=document
.getElementById("searchInput")
.value
.toLowerCase();

const filtered=landRecords.filter(r=>

r.id.toLowerCase().includes(keyword)||

r.district.toLowerCase().includes(keyword)||

r.city.toLowerCase().includes(keyword)||

r.survey.toLowerCase().includes(keyword)||

r.category.toLowerCase().includes(keyword)||

r.status.toLowerCase().includes(keyword)

);

renderTable(filtered);

}
// =======================================
// FILTERS
// =======================================

document
.getElementById("applyFilter")
.addEventListener("click",applyFilters);

function applyFilters(){

const district=document
.getElementById("districtFilter")
.value;

const city=document
.getElementById("cityFilter")
.value;

const category=document
.getElementById("categoryFilter")
.value;

const status=document
.getElementById("statusFilter")
.value;

const filtered=landRecords.filter(item=>{

return(

(district==""||item.district==district)

&&

(city==""||item.city==city)

&&

(category==""||item.category==category)

&&

(status==""||item.status==status)

);

});

renderTable(filtered);

}
// =======================================
// RESET FILTERS
// =======================================

function resetFilters(){

districtFilter.selectedIndex=0;
cityFilter.selectedIndex=0;
categoryFilter.selectedIndex=0;
statusFilter.selectedIndex=0;

renderTable();

}
// =======================================
// =======================================
// LEAFLET MAP
// =======================================

let map = L.map("map").setView([15.9129, 79.7400], 7);

L.tileLayer(
    "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png",
    {
        attribution: "© OpenStreetMap Contributors"
    }
).addTo(map);

// -------------------------
// Andhra Pradesh Boundary
// -------------------------

let stateLayer;
let districtLayer;

fetch("data/ap_state.geojson")
.then(res => res.json())
.then(data => {

    stateLayer = L.geoJSON(data,{

        style:{
            color:"#ff0000",
            weight:4,
            fillOpacity:0
        }

    }).addTo(map);

    map.fitBounds(stateLayer.getBounds());

});

// -------------------------
// District Boundaries
// -------------------------

fetch("data/ap_districts.geojson")
.then(res=>res.json())
.then(data=>{

    districtLayer=L.geoJSON(data,{

        style:{
            color:"#1565c0",
            weight:2,
            fillOpacity:0
        },

        onEachFeature:function(feature,layer){

            let name=
                feature.properties.district ||
                feature.properties.DISTRICT ||
                feature.properties.NAME ||
                feature.properties.NAME_2 ||
                "District";

            layer.bindTooltip(name,{
                sticky:true
            });

        }

    }).addTo(map);

});

// -------------------------
// Land Markers
// -------------------------

let markers=[];

function refreshMap(){

    markers.forEach(marker=>map.removeLayer(marker));

    markers=[];

    landRecords.forEach(land=>{

        const marker=L.marker([land.lat,land.lng])

        .addTo(map)

        .bindPopup(
            "<b>"+land.id+"</b><br>"+
            land.district+"<br>"+
            land.city+"<br>"+
            land.category+"<br>"+
            land.status
        );

        markers.push(marker);

    });

}

document
.getElementById("refreshMap")
.addEventListener("click",refreshMap);
// =======================================
// CHARTS
// =======================================

let categoryChart;
let statusChart;
let districtChart;
let usageChart;

function updateCharts(){

// CATEGORY

const categoryData={};

landRecords.forEach(item=>{

categoryData[item.category]=(categoryData[item.category]||0)+1;

});

if(categoryChart) categoryChart.destroy();

categoryChart=new Chart(

document.getElementById("categoryChart"),

{

type:"pie",

data:{

labels:Object.keys(categoryData),

datasets:[{

data:Object.values(categoryData)

}]

}

}

);

// STATUS

const statusData={};

landRecords.forEach(item=>{

statusData[item.status]=(statusData[item.status]||0)+1;

});

if(statusChart) statusChart.destroy();

statusChart=new Chart(

document.getElementById("statusChart"),

{

type:"bar",

data:{

labels:Object.keys(statusData),

datasets:[{

label:"Status",

data:Object.values(statusData)

}]

}

}

);

// DISTRICT

const districtData={};

landRecords.forEach(item=>{

districtData[item.district]=(districtData[item.district]||0)+1;

});

if(districtChart) districtChart.destroy();

districtChart=new Chart(

document.getElementById("districtChart"),

{

type:"doughnut",

data:{

labels:Object.keys(districtData),

datasets:[{

data:Object.values(districtData)

}]

}

}

);

// USAGE

const used=landRecords.filter(x=>x.status=="Used").length;

const unused=landRecords.filter(x=>x.status=="Unused").length;

const reserved=landRecords.filter(x=>x.status=="Reserved").length;

const disputed=landRecords.filter(x=>x.status=="Disputed").length;

if(usageChart) usageChart.destroy();

usageChart=new Chart(

document.getElementById("usageChart"),

{

type:"polarArea",

data:{

labels:["Used","Unused","Reserved","Disputed"],

datasets:[{

data:[used,unused,reserved,disputed]

}]

}

}

);

}
// =======================================
// DARK MODE
// =======================================

document

.getElementById("darkMode")

.addEventListener("change",function(){

document.body.classList.toggle("dark-mode");

});
// =======================================
// TOAST
// =======================================

function showToast(message){

document.getElementById("toastBody").innerHTML=message;

new bootstrap.Toast(

document.getElementById("liveToast")

).show();

}
// =======================================
// EXPORT CSV
// =======================================

document

.getElementById("exportBtn")

.addEventListener("click",function(){

let csv="ID,District,City,Survey,Category,Area,Status\n";

landRecords.forEach(item=>{

csv+=

item.id+","+

item.district+","+

item.city+","+

item.survey+","+

item.category+","+

item.area+","+

item.status+"\n";

});

const blob=new Blob([csv],{

type:"text/csv"

});

const url=URL.createObjectURL(blob);

const a=document.createElement("a");

a.href=url;

a.download="LandRecords.csv";

a.click();

URL.revokeObjectURL(url);

showToast("CSV Exported");

});
// =======================================
// PRINT
// =======================================

document

.getElementById("printBtn")

.addEventListener("click",function(){

window.print();

});
// =======================================
// RESET DEMO DATA
// =======================================

document

.getElementById("resetData")

.addEventListener("click",function(){

if(confirm("Reset all demo data?")){

localStorage.removeItem("landRecords");

location.reload();

}

});
// =======================================
// INITIALIZE
// =======================================

renderTable();

refreshMap();

updateCharts();

updateDashboard();
// =======================================
// USER DETAILS
// =======================================

const username = sessionStorage.getItem("username");

if (username) {

    document.getElementById("loggedUser").innerHTML = username;

}
// =======================================
// LOGOUT
// =======================================

// =======================================
// LOGOUT
// =======================================

const logoutBtn = document.getElementById("logoutBtn");

if (logoutBtn) {

    logoutBtn.addEventListener("click", function (e) {

        e.preventDefault();

        if (confirm("Are you sure you want to logout?")) {

            sessionStorage.removeItem("isLoggedIn");
            sessionStorage.removeItem("username");

            window.location.replace("login.html");

        }

    });

}