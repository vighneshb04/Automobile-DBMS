// Fetch and populate the vehicle data in the table
const fetchVehicleData = async () => {
    try {
        const response = await fetch('/api/vehicle-data');
        const data = await response.json();

        // Store the original data for filtering
        window.vehicleData = data;

        updateTable(data); // Update the table with the fetched data

    } catch (err) {
        console.error('Error fetching vehicle data:', err);
    }
};

// Function to update the table with the filtered data
const updateTable = (data) => {
    const tableBody = document.querySelector('#vehicle-table tbody');
    tableBody.innerHTML = ''; // Clear existing rows

    data.forEach(vehicle => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${vehicle.did}</td>
            <td>${vehicle.dname}</td>
            <td>${vehicle.dphone}</td>
            <td>${vehicle.dlocation}</td>
            <td>${vehicle.demail}</td>
            <td>${vehicle.vin}</td>
            <td>${vehicle.vcolour}</td>
            <td>${vehicle.vname}</td>
            <td>${vehicle.mid}</td>
            <td>${vehicle.mdate}</td>
            <td>${vehicle.mprice}</td>
            <td>${vehicle.mname}</td>
            <td>${vehicle.gear_type}</td>
            <td>${vehicle.engine_type}</td>
            <td>${vehicle.mode}</td>
            <td>${vehicle.fid}</td>
            <td>${vehicle.back_cam_sensor}</td>
            <td>${vehicle.infotainment_system}</td>
            <td>${vehicle.seat_cover}</td>
            <td>${vehicle.fcolor}</td>
            <td>${vehicle.fprice}</td>
            <td>${vehicle.cid}</td>
            <td>${vehicle.cname}</td>
            <td>${vehicle.cemail}</td>
            <td>${vehicle.cphone}</td>
            <td>${vehicle.payment_method}</td>
            <td>
                
                <button class="delete-btn" data-id="${vehicle.did}">Delete</button>
            </td>
        `;
        tableBody.appendChild(row);
    });

    // Reattach event listeners after the table is populated
    attachEventListeners();
};

// Handle the search input event
document.getElementById('search-bar').addEventListener('input', (event) => {
    const query = event.target.value.toLowerCase();

    // Filter the vehicle data based on the search query
    const filteredData = window.vehicleData.filter(vehicle => {
        return vehicle.did.toLowerCase().includes(query) || vehicle.dname.toLowerCase().includes(query);
    });

    // Update the table with the filtered data
    updateTable(filteredData);
});

// Add event listeners to the Edit and Delete buttons
const attachEventListeners = () => {
    document.querySelectorAll('.edit-btn').forEach(button => {
        button.addEventListener('click', (event) => {
            const did = event.target.dataset.id;
            openEditModal(did);
        });
    });

    document.querySelectorAll('.delete-btn').forEach(button => {
        button.addEventListener('click', (event) => {
            const did = event.target.dataset.id;
            deleteVehicle(did);
        });
    });
};

// Open the edit modal and populate the fields with the current vehicle data
const openEditModal = async (did) => {
    try {
        const response = await fetch(`/api/vehicle-data/${did}`);
        const vehicle = await response.json();

        // Fill the modal fields with the vehicle's current data
        Object.keys(vehicle).forEach(key => {
            const field = document.getElementById(key.toLowerCase());
            if (field) {
                if (field.type === 'checkbox') {
                    field.checked = vehicle[key];
                } else {
                    field.value = vehicle[key];
                }
            }
        });

        // Show the modal
        document.getElementById('edit-modal').style.display = 'block';
    } catch (err) {
        console.error('Error fetching vehicle data for edit:', err);
    }
};

// Save the changes made in the edit modal
document.getElementById('edit-form').addEventListener('submit', async (event) => {
    event.preventDefault(); // Prevent form from submitting in the traditional way

    // Collect the form data
    const formData = new FormData(event.target);
    const updatedData = Object.fromEntries(formData.entries());

    // Manually handle checkbox fields
    updatedData.back_cam_sensor = document.getElementById('back_cam_sensor').checked;
    updatedData.infotainment_system = document.getElementById('infotainment_system').checked;

    console.log(updatedData); // Debugging: check if form data is collected correctly

    try {
        const response = await fetch(`/api/vehicle-data/${updatedData.did}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(updatedData),
        });

        if (response.ok) {
            alert('Record updated successfully');
            document.getElementById('edit-modal').style.display = 'none'; // Close modal
            fetchVehicleData();  // Refresh the table data
        } else {
            console.error('Error updating record');
        }
    } catch (err) {
        console.error('Error:', err);
    }
});

// Delete a vehicle record
const deleteVehicle = async (did) => {
    if (confirm('Are you sure you want to delete this record?')) {
        try {
            const response = await fetch(`/api/vehicle-data/${did}`, { method: 'DELETE' });

            if (response.ok) {
                alert('Record deleted successfully');
                fetchVehicleData();  // Refresh the table data
            } else {
                console.error('Error deleting record');
            }
        } catch (err) {
            console.error('Error:', err);
        }
    }
};

// Close the modal
document.getElementById('close-modal').addEventListener('click', () => {
    document.getElementById('edit-modal').style.display = 'none';
});

// Fetch data on page load
document.addEventListener('DOMContentLoaded', fetchVehicleData);
