// Function to fetch customer data and update the table
const fetchCustomerData = async (searchTerm = '') => {
    try {
        const customerResponse = await fetch('/api/customers');
        const customerData = await customerResponse.json();
        console.log("Fetched customer data:", customerData);

        const tableBody = document.querySelector('#customer-table tbody');
        if (!tableBody) {
            console.error('Table body not found');
            return;
        }
        tableBody.innerHTML = ''; // Clear existing rows

        // Filter data based on search term
        const filteredData = customerData.filter(customer => {
            return customer.cid.toString().includes(searchTerm) || customer.cname.toLowerCase().includes(searchTerm.toLowerCase());
        });

        if (filteredData.length === 0) {
            console.log('No matching data found for the search term:', searchTerm);
        }

        // Add rows to the table
        filteredData.forEach(customer => {
            const row = document.createElement('tr');
            row.innerHTML = `
                <td>${customer.cid}</td>
                <td>${customer.cname}</td>
                <td>${customer.cemail}</td>
                <td>${customer.cphone}</td>
                <td>${customer.amount_paid}</td>
                <td>${customer.vehicle_name || 'N/A'}</td>
                <td>${customer.modal_name}</td>
                <td>${customer.extra_features}</td>
                <td>
                    <button class="delete-btn" data-id="${customer.cid}">Delete</button>
                </td>
            `;
            tableBody.appendChild(row);
        });


    } catch (err) {
        console.error('Error fetching customer data:', err);
    }
};

// Function to add a new customer
const addCustomer = async (customerData) => {
    try {
        const response = await fetch('/api/customers', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(customerData),
        });

        if (response.ok) {
            console.log('Customer added successfully');
            // After adding the customer, fetch the updated data
            fetchCustomerData();
        } else {
            console.error('Failed to add customer:', response.statusText);
        }
    } catch (err) {
        console.error('Error adding customer:', err);
    }
};

// Function to delete a customer
const deleteCustomer = async (cid) => {
    try {
        const response = await fetch(`/api/customers/${cid}`, {
            method: 'DELETE',
        });

        if (response.ok) {
            console.log(`Customer with CID ${cid} deleted successfully.`);
            // After successful deletion, fetch the updated data
            fetchCustomerData();
        } else {
            console.error('Failed to delete customer:', response.statusText);
        }
    } catch (err) {
        console.error('Error deleting customer:', err);
    }
};

// Handle form submission for adding a new customer
document.getElementById('add-customer-form').addEventListener('submit', async (event) => {
    event.preventDefault(); // Prevent the default form submission

    // Get form data
    const cid = document.getElementById('cid').value;
    const cname = document.getElementById('cname').value;
    const cemail = document.getElementById('cemail').value;
    const cphone = document.getElementById('cphone').value;
    const amount_paid = document.getElementById('amount_paid').value;
    const vehicle_name = document.getElementById('vehicle_name').value;
    const modal_name = document.getElementById('modal_name').value;
    const extra_features = document.getElementById('extra_features').value;

    // Create customer object
    const newCustomer = {
        cid,
        cname,
        cemail,
        cphone,
        amount_paid,
        vehicle_name,
        modal_name,
        extra_features,
    };

    // Call the function to add the customer
    await addCustomer(newCustomer);

    // Reset the form
    document.getElementById('add-customer-form').reset();
});

// Handle search input event to filter rows based on CID or CNAME
document.getElementById('search-bar').addEventListener('input', (event) => {
    const searchTerm = event.target.value; // Get the value from the search input
    fetchCustomerData(searchTerm); // Fetch and filter data based on search term
});

// Fetch data on page load
document.addEventListener('DOMContentLoaded', () => {
    fetchCustomerData(); // Fetch data without any filter initially
});
