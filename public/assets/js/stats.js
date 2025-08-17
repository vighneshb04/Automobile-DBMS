window.addEventListener('DOMContentLoaded', async () => {
    try {
      // Fetch statistics from the backend API
      const response = await fetch('/api/stats');
      const stats = await response.json();
  
      // Update the HTML with the fetched data
      document.getElementById('total-customers').textContent = stats.totalCustomers;
      document.getElementById('total-cars-sold').textContent = stats.totalCarsSold;
      document.getElementById('total-dealers').textContent = stats.totalDealers;
      document.getElementById('total-models').textContent = stats.totalModels;
      document.getElementById('total-vehicles').textContent = stats.totalVehicles;
    } catch (error) {
      console.error('Error fetching stats:', error);
    }
  });
  