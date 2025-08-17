// Fetch and display all models
async function fetchModels() {
  try {
    const response = await fetch('/api/model');
    if (!response.ok) throw new Error('Failed to fetch models');
    const models = await response.json();
    console.log('Fetched Models:', models);

    const modelTableBody = document.querySelector('#model-table tbody');
    if (!modelTableBody) {
      console.error("Model table body element not found");
      return;
    }
    modelTableBody.innerHTML = ''; // Clear existing rows

    models.forEach(model => {
      const row = document.createElement('tr');
      row.innerHTML = `
        <td>${model.mid}</td>
        <td>${model.vname}</td>
        <td>${model.mname}</td>
        <td>${model.manu_date}</td>
        <td>${model.geartype || 'N/A'}</td>
        <td>${model.enginetype || 'N/A'}</td>
        <td>${model.mode}</td>
        <td>${model.price}</td>
        <td>
          <button class="btn btn-danger" onclick="deleteModel('${model.mid}')">Delete</button>
        </td>
      `;
      modelTableBody.appendChild(row);
    });
  } catch (error) {
    console.error('Error fetching models:', error);
    alert('Could not fetch models. Please try again later.');
  }
}

// Add a new model
async function addModel(event) {
  event.preventDefault();

  const modelData = {
    mid: document.getElementById('mid').value,
    vname: document.getElementById('vname').value,
    mname: document.getElementById('mname').value,
    manu_date: document.getElementById('manu_date').value,
    geartype: document.getElementById('geartype').value || null,
    enginetype: document.getElementById('enginetype').value || null,
    mode: document.getElementById('mode').value,
    price: document.getElementById('price').value,
  };

  try {
    const response = await fetch('/api/model', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(modelData),
    });

    if (response.ok) {
      alert('Model added successfully');
      fetchModels(); // Refresh the model list
      document.getElementById('add-model-form').reset(); // Clear the form
    } else {
      throw new Error('Failed to add model');
    }
  } catch (error) {
    console.error('Error adding model:', error);
    alert('Could not add model. Please check the form and try again.');
  }
}

// Delete a model
async function deleteModel(mid) {
  if (confirm('Are you sure you want to delete this model?')) {
    try {
      const response = await fetch(`/api/model/${mid}`, {
        method: 'DELETE',
      });

      if (response.ok) {
        alert('Model deleted successfully');
        fetchModels(); // Refresh the model list
      } else {
        throw new Error('Failed to delete model');
      }
    } catch (error) {
      console.error('Error deleting model:', error);
      alert('Could not delete model. Please try again later.');
    }
  }
}

// Attach the form submission to the addModel function
document.getElementById('add-model-form')?.addEventListener('submit', addModel);

// Fetch models on page load
window.addEventListener('load', fetchModels);
