function get(id){ 
  return document.getElementById(id); 
}

/* ===============================
   LOGIN SYSTEM
=================================*/
function login(){
  if(get("username").value==="admin" && get("password").value==="123"){
    localStorage.setItem("loggedIn","true");
    location.href="dashboard.html";
  }else{
    alert("Invalid Login");
  }
}

function logout(){
  localStorage.removeItem("loggedIn");
  location.href="index.html";
}

if(!location.pathname.includes("index.html")){
  if(localStorage.getItem("loggedIn")!=="true"){
    location.href="index.html";
  }
}

/* ===============================
   LOCAL STORAGE
=================================*/
let students = JSON.parse(localStorage.getItem("students")) || [];
let teachers = JSON.parse(localStorage.getItem("teachers")) || [];

/* ===============================
   STUDENT SYSTEM
=================================*/
function addStudent(){

  let id = get("sID").value.trim();
  if(students.some(s=>s.id===id)){
    return alert("Duplicate Student ID!");
  }

  let obj = {
    name: get("sName").value,
    father: get("sFather").value,
    id: id,
    contact: get("sContact").value,
    address: get("sAddress").value,
    joining: get("sJoining") ? get("sJoining").value : "",
    monthlyFee: Number(get("sFee").value || 0),
    feeStatus: get("sFeeStatus") ? get("sFeeStatus").value : "Unpaid",
    present: 0,
    absent: 0
  };

  students.push(obj);
  localStorage.setItem("students",JSON.stringify(students));
  displayStudents();
  updateDashboard();
}

function displayStudents(){
  let table = get("studentTable");
  if(!table) return;

  table.innerHTML="";
  students.forEach((s,i)=>{
    table.innerHTML+=`
    <tr>
      <td>${s.name}</td>
      <td>${s.father}</td>
      <td>${s.id}</td>
      <td>${s.contact}</td>
      <td>${s.address}</td>
      <td>${s.joining}</td>
      <td>${s.monthlyFee}</td>
      <td>${s.feeStatus}</td>
      <td>
        P:${s.present} A:${s.absent}
        <br>
        <button onclick="markStudent(${i},'present')">P</button>
        <button onclick="markStudent(${i},'absent')">A</button>
      </td>
      <td>
        <button onclick="toggleFeeStatus(${i})">
          ${s.feeStatus==="Paid" ? "Mark Unpaid" : "Mark Paid"}
        </button>
        <button onclick="editStudent(${i})">Edit</button>
        <button onclick="deleteStudent(${i})">Delete</button>
      </td>
    </tr>`;
  });
}

function toggleFeeStatus(i){
  students[i].feeStatus = 
    students[i].feeStatus==="Paid" ? "Unpaid" : "Paid";

  localStorage.setItem("students",JSON.stringify(students));
  displayStudents();
}

function markStudent(i,type){
  students[i][type]++;
  localStorage.setItem("students",JSON.stringify(students));
  displayStudents();
}

function deleteStudent(i){
  students.splice(i,1);
  localStorage.setItem("students",JSON.stringify(students));
  displayStudents();
  updateDashboard();
}

function editStudent(i){
  let s = students[i];

  let newName = prompt("Edit Name", s.name);
  if(newName===null) return;

  s.name = newName;
  s.father = prompt("Edit Father Name", s.father);
  s.contact = prompt("Edit Contact", s.contact);
  s.address = prompt("Edit Address", s.address);

  localStorage.setItem("students",JSON.stringify(students));
  displayStudents();
}

/* ===============================
   TEACHER SYSTEM
=================================*/
function addTeacher(){

  let id = get("tID").value.trim();
  if(teachers.some(t=>t.id===id)){
    return alert("Duplicate Teacher ID!");
  }

  let obj = {
    name: get("tName").value,
    qualification: get("tQualification").value,
    id: id,
    contact: get("tContact").value,
    address: get("tAddress").value,
    joining: get("tJoining").value,
    monthlySalary: Number(get("tSalary").value || 0),
    salaryStatus: get("tSalaryStatus").value,
    present: 0,
    absent: 0,
    leave: 0
  };

  teachers.push(obj);
  localStorage.setItem("teachers",JSON.stringify(teachers));
  displayTeachers();
  updateDashboard();
}

function displayTeachers(){
  let table = get("teacherTable");
  if(!table) return;

  table.innerHTML="";
  teachers.forEach((t,i)=>{
    table.innerHTML+=`
    <tr>
      <td>${t.name}</td>
      <td>${t.qualification}</td>
      <td>${t.id}</td>
      <td>${t.contact}</td>
      <td>${t.address}</td>
      <td>${t.joining}</td>
      <td>${t.monthlySalary}</td>
      <td>${t.salaryStatus}</td>
      <td>
        P:${t.present} A:${t.absent} L:${t.leave}
        <br>
        <button onclick="markTeacher(${i},'present')">P</button>
        <button onclick="markTeacher(${i},'absent')">A</button>
        <button onclick="markTeacher(${i},'leave')">L</button>
      </td>
      <td>
        <button onclick="toggleSalaryStatus(${i})">
          ${t.salaryStatus==="Paid" ? "Mark Unpaid" : "Mark Paid"}
        </button>
        <button onclick="editTeacher(${i})">Edit</button>
        <button onclick="deleteTeacher(${i})">Delete</button>
      </td>
    </tr>`;
  });
}

function toggleSalaryStatus(i){
  teachers[i].salaryStatus =
    teachers[i].salaryStatus==="Paid" ? "Unpaid" : "Paid";

  localStorage.setItem("teachers",JSON.stringify(teachers));
  displayTeachers();
}

function markTeacher(i,type){
  teachers[i][type]++;
  localStorage.setItem("teachers",JSON.stringify(teachers));
  displayTeachers();
}

function deleteTeacher(i){
  teachers.splice(i,1);
  localStorage.setItem("teachers",JSON.stringify(teachers));
  displayTeachers();
  updateDashboard();
}

function editTeacher(i){
  let t = teachers[i];

  let newName = prompt("Edit Name", t.name);
  if(newName===null) return;

  t.name = newName;
  t.qualification = prompt("Edit Qualification", t.qualification);
  t.contact = prompt("Edit Contact", t.contact);
  t.address = prompt("Edit Address", t.address);

  localStorage.setItem("teachers",JSON.stringify(teachers));
  displayTeachers();
}

/* ===============================
   DASHBOARD
=================================*/
function updateDashboard(){
  if(get("totalStudents"))
    get("totalStudents").innerText=students.length;

  if(get("totalTeachers"))
    get("totalTeachers").innerText=teachers.length;
}

/* ===============================
   INITIAL LOAD
=================================*/
displayStudents();
displayTeachers();
updateDashboard();
/* ===============================
   REPORTS SYSTEM
=================================*/
function loadReports(){

  // Totals
  if(get("rTotalStudents"))
    get("rTotalStudents").innerText = students.length;

  if(get("rTotalTeachers"))
    get("rTotalTeachers").innerText = teachers.length;

  // Total Fee (Paid only)
  let totalFee = students
    .filter(s => s.feeStatus === "Paid")
    .reduce((sum, s) => sum + s.monthlyFee, 0);

  if(get("rTotalFee"))
    get("rTotalFee").innerText = totalFee;

  // Total Salary (Paid only)
  let totalSalary = teachers
    .filter(t => t.salaryStatus === "Paid")
    .reduce((sum, t) => sum + t.monthlySalary, 0);

  if(get("rTotalSalary"))
    get("rTotalSalary").innerText = totalSalary;

  // Load tables
  loadStudentReportTable();
  loadTeacherReportTable();
  loadChart();
}
function loadStudentReportTable(){
  let table = get("studentsReportTable");
  if(!table) return;

  table.innerHTML = `
    <tr>
      <th>Name</th>
      <th>ID</th>
      <th>Fee</th>
      <th>Status</th>
    </tr>
  `;

  students.forEach(s => {
    table.innerHTML += `
      <tr>
        <td>${s.name}</td>
        <td>${s.id}</td>
        <td>${s.monthlyFee}</td>
        <td>${s.feeStatus}</td>
      </tr>
    `;
  });
}
function loadTeacherReportTable(){
  let table = get("teachersReportTable");
  if(!table) return;

  table.innerHTML = `
    <tr>
      <th>Name</th>
      <th>ID</th>
      <th>Salary</th>
      <th>Status</th>
    </tr>
  `;

  teachers.forEach(t => {
    table.innerHTML += `
      <tr>
        <td>${t.name}</td>
        <td>${t.id}</td>
        <td>${t.monthlySalary}</td>
        <td>${t.salaryStatus}</td>
      </tr>
    `;
  });
}
function printReport(){
  window.print();
}
function exportExcel(){

  let wb = XLSX.utils.book_new();

  let studentSheet = XLSX.utils.json_to_sheet(students);
  let teacherSheet = XLSX.utils.json_to_sheet(teachers);

  XLSX.utils.book_append_sheet(wb, studentSheet, "Students");
  XLSX.utils.book_append_sheet(wb, teacherSheet, "Teachers");

  XLSX.writeFile(wb, "School_Report.xlsx");
}
function searchStudent(){
  let value = get("searchStudent").value.toLowerCase();
  let rows = document.querySelectorAll("#studentTable tr");

  rows.forEach(row=>{
    row.style.display = row.innerText.toLowerCase().includes(value)
      ? "" : "none";
  });
}
function filterReport(){
  let month = get("reportMonth").value;

  let filtered = students.filter(s => s.joining.startsWith(month));

  alert("Students joined this month: " + filtered.length);
}
function loadChart(){
  let paid = students.filter(s=>s.feeStatus==="Paid").length;
  let unpaid = students.length - paid;

  new Chart(document.getElementById("myChart"), {
    type: "pie",
    data: {
      labels: ["Paid", "Unpaid"],
      datasets: [{
        data: [paid, unpaid]
      }]
    }
  });
}