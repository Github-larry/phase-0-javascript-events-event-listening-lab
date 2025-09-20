// Function that adds an event listener to the input#button element
function addingEventListener() {
  // Grab the input element with id 'button'
  const input = document.getElementById('button');

  // Named callback function for the click event
  function clickAlert() {
    alert('I was clicked!');
  }

  // Add click event listener using the named function
  input.addEventListener('click', clickAlert);
}

// Call the function to activate the event listener
addingEventListener();

// Export the function for testing
module.exports = { addingEventListener };
