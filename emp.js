let employees =
JSON.parse(localStorage.getItem("employees")) || [];
displayEmployee();
function addEmployee(){
    let name=document.getElementById("empName").value;
    let age=document.getElementById("empAge").value;
    let department=document.getElementById("empDepartment").value;
    let salary=document.getElementById("empSalary").value;
    if (name === "" || age === "" || department === "" || salary === "") {
        alert("Please fill in all fields");
        return;
    }
    let employee={
        id:Date.now(),
        name:name,
        age:age,
        department:department,
        salary:salary
    };
    employees.push(employee);
    localStorage.setItem("employees", JSON.stringify(employees));
    clearForm();
    displayEmployee();
}
function displayEmployee() {
    let Table = document.getElementById("employeeTable");   
    Table.innerHTML = "";

    employees.forEach(function(emp) {
        Table.innerHTML += `
        <tr>
            <td>${emp.id}</td>
            <td>${emp.name}</td>
            <td>${emp.age}</td>
            <td>${emp.department}</td>
            <td>${emp.salary}</td>
            <td>
                <button class="edit-btn" onclick="editEmployee(${emp.id})">Edit</button>
                <button class="delete-btn" onclick="deleteEmployee(${emp.id})">Delete</button>
            </td>
        </tr>
        `;
    });
}
function clearForm() {
    document.getElementById("empName").value = "";
    document.getElementById("empAge").value = "";
    document.getElementById("empDepartment").value = "";
    document.getElementById("empSalary").value = "";
}
function deleteEmployee(id) {
    employees = employees.filter(function(emp) {
        return emp.id !== id;
    });
    localStorage.setItem("employees", JSON.stringify(employees));
    displayEmployees();
}
function editEmployee(id) {
    let emp = employees.find(function(emp) {
        return emp.id === id;
    });   
    document.getElementById("empName").value = emp.name;
    document.getElementById("empAge").value = emp.age;
    document.getElementById("empDepartment").value = emp.department;
    document.getElementById("empSalary").value = emp.salary;
    deleteEmployee(id);
    displayEmployee();
} 