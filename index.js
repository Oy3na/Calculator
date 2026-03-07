let calculation = localStorage.getItem('calculation') || ''; // Retrieve the current calculation from local storage or initialize it as an empty string if not found

displayCalculation(); // Display the current calculation on the page

function updateCalculation (value) {
  calculation += value;

  displayCalculation();

  localStorage.setItem('calculation', calculation); // Store the current calculation in local storage
    
}

function displayCalculation () {
  document.querySelector('.js-message').innerHTML = calculation;
}
