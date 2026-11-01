// =========================================================================
// DYNAMIC SEARCH & FILTER FUNCTIONALITY (products.html)
// =========================================================================
document.addEventListener("DOMContentLoaded", function () {
    const searchInput = document.getElementById("menu-search");
    
    // Only run if the search input box exists on the current page
    if (searchInput) {
        searchInput.addEventListener("keyup", function () {
            const filterValue = searchInput.value.toLowerCase();
            const menuItems = document.querySelectorAll(".menu-item-box");

            menuItems.forEach(function (item) {
                const itemName = item.querySelector("h4").textContent.toLowerCase();
                const itemDescription = item.querySelector("p").textContent.toLowerCase();

                // If the search word matches the item name or description, show it
                if (itemName.includes(filterValue) || itemDescription.includes(filterValue)) {
                    item.style.display = "block";
                } else {
                    item.style.display = "none"; // Hide if it doesn't match
                }
            });
        });
    }

    // =========================================================================
    // CLIENT-SIDE ENQUIRY FORM VALIDATION & PROCESSING (enquiry.html)
    // =========================================================================
    const enquiryForm = document.getElementById("order-form");
    const responseBlock = document.getElementById("form-response");

    if (enquiryForm) {
        enquiryForm.addEventListener("submit", function (event) {
            event.preventDefault(); // Stop page from reloading

            // Grab form values
            const customerName = document.getElementById("customer_name").value.trim();
            const customerPhone = document.getElementById("customer_phone").value.trim();
            const mealSelected = document.getElementById("main_meal").options[document.getElementById("main_meal").selectedIndex].text;

            // Simple phone length check validation
            if (customerPhone.length < 10) {
                alert("Please enter a valid South African phone number (minimum 10 digits).");
                return;
            }

            // Simulate AJAX processing delay and display a user response box
            responseBlock.style.display = "block";
            responseBlock.style.backgroundColor = "#fc1717";
            responseBlock.style.padding = "15px";
            responseBlock.style.borderLeft = "5px solid #ffc800";
            responseBlock.style.marginTop = "20px";
            
            responseBlock.innerHTML = `
                <h4>Thank you, ${customerName}!</h4>
                <p>Your order for <strong>${mealSelected}</strong> has been received successfully.</p>
                <p><strong>Status:</strong> Being prepared fresh in our kitchen. Please collect it at our Kanyamazane branch in 15-20 minutes. Please bring cash for collection.</p>
            `;

            enquiryForm.reset(); // Clear form fields
        });
    }
});
