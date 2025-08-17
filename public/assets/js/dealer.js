// Fetch and display all dealers
async function fetchDealers() {
  try {
    const response = await fetch('/api/dealer');
    if (!response.ok) throw new Error('Failed to fetch dealers');
    const dealers = await response.json();
    console.log('Fetched Dealers:', dealers);

    const dealerTableBody = document.querySelector('#dealer-table tbody');
    if (!dealerTableBody) {
      console.error("Dealer table body element not found");
      return;
    }
    dealerTableBody.innerHTML = ''; // Clear existing rows

    dealers.forEach(dealer => {
      const row = document.createElement('tr');
      row.innerHTML = `
        <td>${dealer.did}</td>
        <td>${dealer.dname}</td>
        <td>${dealer.vname || 'N/A'}</td>
        <td>${dealer.dphone}</td>
        <td>${dealer.dlocation || 'N/A'}</td>
        <td>${dealer.demail}</td>
        <td>
          
          <button class="btn btn-danger" onclick="deleteDealer('${dealer.did}')">Delete</button>
        </td>
      `;
      dealerTableBody.appendChild(row);
    });
  } catch (error) {
    console.error('Error fetching dealers:', error);
    alert('Could not fetch dealers. Please try again later.');
  }
}

// Add a new dealer
async function addDealer(event) {
  event.preventDefault();

  const dealerData = {
    did: document.getElementById('did').value,
    dname: document.getElementById('dname').value,
    vname: document.getElementById('vname').value || null,
    dphone: document.getElementById('dphone').value,
    dlocation: document.getElementById('dlocation').value || null,
    demail: document.getElementById('demail').value,
  };

  try {
    const response = await fetch('/api/dealer', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(dealerData),
    });

    if (response.ok) {
      alert('Dealer added successfully');
      fetchDealers(); // Refresh the dealer list
      document.getElementById('add-dealer-form').reset(); // Clear the form
    } else {
      throw new Error('Failed to add dealer');
    }
  } catch (error) {
    console.error('Error adding dealer:', error);
    alert('Could not add dealer. Please check the form and try again.');
  }
}

// Delete a dealer
async function deleteDealer(did) {
  if (confirm('Are you sure you want to delete this dealer?')) {
    try {
      const response = await fetch(`/api/dealer/${did}`, {
        method: 'DELETE',
      });

      if (response.ok) {
        alert('Dealer deleted successfully');
        fetchDealers(); // Refresh the dealer list
      } else {
        throw new Error('Failed to delete dealer');
      }
    } catch (error) {
      console.error('Error deleting dealer:', error);
      alert('Could not delete dealer. Please try again later.');
    }
  }
}

// Attach the form submission to the addDealer function
document.getElementById('add-dealer-form')?.addEventListener('submit', addDealer);

// Fetch dealers on page load
window.addEventListener('load', fetchDealers);
