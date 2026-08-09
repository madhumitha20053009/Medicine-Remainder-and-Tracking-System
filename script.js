// Login
function login() {
    const username = document.getElementById("username").value;
    const password = document.getElementById("password").value;
    const message = document.getElementById("loginMessage");
    if (username === "admin" && password === "1234") {
        localStorage.setItem("loggedIn", "true");
        window.location.href = "dashboard.html";
    } else {
        message.innerHTML = "Invalid username or password!";
        message.style.color = "red";
    }
}
// Logout
function logout() {
    localStorage.removeItem("loggedIn");
    window.location.href = "login.html";
}
// Add Medicine
function addMedicine() {
    const name = document.getElementById("medicineName").value;
    const dosage = document.getElementById("dosage").value;
    const time = document.getElementById("medicineTime").value;
    if (name === "" || dosage === "" || time === "") {
        alert("Please fill all fields!");
        return;
    }
    const medicine = {
        name: name,
        dosage: dosage,
        time: time,
        status: "Not Taken"
    };
    let medicines = JSON.parse(
        localStorage.getItem("medicines")
    ) || [];
    medicines.push(medicine);
    localStorage.setItem(
        "medicines",
        JSON.stringify(medicines)
    );
    document.getElementById("medicineName").value = "";
    document.getElementById("dosage").value = "";
    document.getElementById("medicineTime").value = "";
    displayMedicines();
}
// Display Medicines
function displayMedicines() {
    const list = document.getElementById("medicineList");
    if (!list) return;
    const medicines = JSON.parse(
        localStorage.getItem("medicines")
    ) || [];
    list.innerHTML += ;
    medicines.forEach((medicine, index) => {
        list.innerHTML += `
            <div class="medicine-card">
                <h3>
 ${medicine.name}</h3>
                <p><strong>Dosage:</strong> ${medicine.dosage}</p>
                <p><strong>Time:</strong> ${medicine.time}</p>
                <p class="status">Status: ${medicine.status}</p>
                <button onclick="markTaken(${index})">
 Mark as Taken
                </button>
                <button onclick="deleteMedicine(${index})">
                    Delete
                </button>
            </div>
            `;
    });
}
// Mark medicine as taken
function markTaken(index) {
    let medicines = JSON.parse(
        localStorage.getItem("medicines")
    ) || [];
    medicines[index].status = "Taken";
    localStorage.setItem(
        "medicines",
        JSON.stringify(medicines)
    );
    displayMedicines();
}
// Delete medicine
function deleteMedicine(index) {
    let medicines = JSON.parse(
        localStorage.getItem("medicines")
    ) || [];
    medicines.splice(index, 1);
    localStorage.setItem(
        "medicines",
        JSON.stringify(medicines)
    );
    displayMedicines();
}
// Load medicines when dashboard opens
displayMedicines();