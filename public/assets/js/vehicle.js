// vehicle.js

// Fetch and display all vehicle data
async function fetchVehicles() {
    try {
      const response = await fetch('/api/vehicle');
      const vehicles = await response.json();
  
      const vehicleTableBody = document.querySelector('#vehicle-table tbody');
      vehicleTableBody.innerHTML = ''; // Clear existing rows
  
      vehicles.forEach(vehicle => {
        const row = document.createElement('tr');
        row.innerHTML = `
          <td>${vehicle.vin}</td>
          <td>${vehicle.vname}</td>
          <td>${vehicle.mid}</td>
          <td>${vehicle.fid}</td>
          <td>${vehicle.back_cam_sensor ? 'Yes' : 'No'}</td>
          <td>${vehicle.infotainment_system ? 'Yes' : 'No'}</td>
          <td>${vehicle.seat_cover}</td>
          <td>${vehicle.vcolour}</td>
          <td>${vehicle.fcolor}</td>
          <td>${vehicle.fprice}</td>
          <td>
            
            <button class="btn btn-danger" onclick="deleteVehicle('${vehicle.vin}')">Delete</button>
          </td>
        `;
        vehicleTableBody.appendChild(row);
      });
    } catch (error) {
      console.error('Error fetching vehicles:', error);
    }
  }
  
  // Add a new vehicle
  async function addVehicle(event) {
    event.preventDefault();
  
    const vehicleData = {
      vin: document.getElementById('vin').value,
      vname: document.getElementById('vname').value,
      mid: document.getElementById('mid').value,
      fid: document.getElementById('fid').value,
      back_cam_sensor: document.getElementById('back_cam_sensor').checked,
      infotainment_system: document.getElementById('infotainment_system').checked,
      seat_cover: document.getElementById('seat_cover').value,
      vcolour: document.getElementById('vcolour').value,
      fcolor: document.getElementById('fcolor').value,
      fprice: document.getElementById('fprice').value
    };
  
    try {
      const response = await fetch('/api/vehicle', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(vehicleData)
      });
  
      if (response.ok) {
        alert('Vehicle added successfully');
        fetchVehicles(); // Refresh the vehicle list
        document.getElementById('add-vehicle-form').reset(); // Clear the form
      } else {
        alert('Failed to add vehicle');
      }
    } catch (error) {
      console.error('Error adding vehicle:', error);
    }
  }
  
  // Delete a vehicle
  async function deleteVehicle(vin) {
    if (confirm('Are you sure you want to delete this vehicle?')) {
      try {
        const response = await fetch(`/api/vehicle/${vin}`, {
          method: 'DELETE'
        });
  
        if (response.ok) {
          alert('Vehicle deleted successfully');
          fetchVehicles(); // Refresh the vehicle list
        } else {
          alert('Failed to delete vehicle');
        }
      } catch (error) {
        console.error('Error deleting vehicle:', error);
      }
    }
  }
  
  // Edit vehicle (you can modify this to open a form to update the vehicle data)
  function editVehicle(vin) {
    alert('Editing vehicle with VIN: ' + vin);
    // You can implement a similar approach as delete or open a form to pre-fill the data for editing
  }
  
  // Search function
  document.getElementById('search-bar').addEventListener('input', (event) => {
    const query = event.target.value.toLowerCase();
    const rows = document.querySelectorAll('#vehicle-table tbody tr');
    rows.forEach(row => {
      const vin = row.cells[0].textContent.toLowerCase();
      const name = row.cells[1].textContent.toLowerCase();
      if (vin.includes(query) || name.includes(query)) {
        row.style.display = '';
      } else {
        row.style.display = 'none';
      }
    });
  });
  
  // Attach the form submission to the addVehicle function
  document.getElementById('add-vehicle-form').addEventListener('submit', addVehicle);
  
  // Fetch vehicles on page load
  window.onload = fetchVehicles;
  