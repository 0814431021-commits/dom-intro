console.log("script started")
// Variblet track the number of clicks
let clicks = 0;


// Varible to store the click display h1 element
let clickDisplay = document.getElementById("click-display");



// Set the initial text for click count h1
clickDisplay.innerText = "Clicks: " + clicks;


// Called each time the image is clicked
function handleClick() {
    console.log("Click"); 
    // Add on to click count
    clicks = clicks + 1;
    // Update click count display h1
    clickDisplay.innerText = "Clicks: " + clicks;

    if (clicks == 10) {
        alert("You have reached 10 clicks");
    }
    
}