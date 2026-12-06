
// API address
const apiUrl = "/api/equipment";

// Load all equipment when page opens
document.addEventListener("DOMContentLoaded", function () {
    loadEquipment();
});

// Get equipment from Spring Boot
async function loadEquipment() {

    const response = await fetch(apiUrl);
    const equipmentList = await response.json();

    displayEquipment(equipmentList);
    updateDashboard(equipmentList);
}

// Display equipment in the table
function displayEquipment(equipmentList) {

    const table = document.getElementById("equipmentTable");

    table.innerHTML = "";

    equipmentList.forEach(function (equipment) {

        const row = `
            <tr>
                <td>${equipment.equipmentId}</td>
                <td>${equipment.equipmentName}</td>
                <td>
                    ${equipment.quantity}
                    ${equipment.quantity < 30 ? "⚠️ Low Stock" : ""}
                </td>
                <td>${equipment.condition}</td>
                <td>
                    <button onclick="editEquipment(${equipment.equipmentId})">
                        Edit
                    </button>

                    <button onclick="deleteEquipment(${equipment.equipmentId})">
                        Delete
                    </button>
                </td>
            </tr>
        `;

        table.innerHTML += row;
    });
}

// Update dashboard numbers
function updateDashboard(equipmentList) {

    document.getElementById("totalEquipment").innerText =
        equipmentList.length;

    const lowStockItems = equipmentList.filter(function (equipment) {
        return equipment.quantity < 30;
    });

    document.getElementById("lowStock").innerText =
        lowStockItems.length;
}

// Add new equipment
document.getElementById("equipmentForm").addEventListener("submit", async function (event) {

    event.preventDefault();

    const equipment = {
        equipmentId: Number(document.getElementById("equipmentId").value),
        equipmentName: document.getElementById("equipmentName").value,
        quantity: Number(document.getElementById("quantity").value),
        condition: document.getElementById("condition").value
    };

    await fetch(apiUrl, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(equipment)
    });

    document.getElementById("equipmentForm").reset();

    loadEquipment();
});

// Delete equipment
async function deleteEquipment(id) {

    const confirmDelete = confirm("Are you sure you want to delete this equipment?");

    if (confirmDelete) {

        await fetch(apiUrl + "/" + id, {
            method: "DELETE"
        });

        loadEquipment();
    }
}

// Edit equipment
async function editEquipment(id) {

    const response = await fetch(apiUrl + "/" + id);
    const equipment = await response.json();

    const newName = prompt("Enter equipment name:", equipment.equipmentName);
    const newQuantity = prompt("Enter quantity:", equipment.quantity);
    const newCondition = prompt("Enter condition:", equipment.condition);

    if (newName === null || newQuantity === null || newCondition === null) {
        return;
    }

    const updatedEquipment = {
        equipmentId: id,
        equipmentName: newName,
        quantity: Number(newQuantity),
        condition: newCondition
    };

    await fetch(apiUrl + "/" + id, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(updatedEquipment)
    });

    loadEquipment();
}

// Search equipment by name or ID
async function searchEquipment() {

    const searchValue = document.getElementById("searchInput").value.toLowerCase();

    // Get all equipment records
    const response = await fetch(apiUrl);
    const equipmentList = await response.json();

    // Filter matching equipment
    const filteredList = equipmentList.filter(function (equipment) {

        return equipment.equipmentName.toLowerCase().includes(searchValue) ||
               equipment.equipmentId.toString().includes(searchValue);

    });

    // Display matching records
    displayEquipment(filteredList);
}