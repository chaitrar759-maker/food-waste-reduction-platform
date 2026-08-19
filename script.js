// =========================
// FOODBRIDGE - DONATION SYSTEM
// =========================


// Scroll to donation section
function scrollToDonation() {

    document.getElementById("donation").scrollIntoView({
        behavior: "smooth"
    });

}


// Show available food section
function showFood() {

    document.getElementById("food").scrollIntoView({
        behavior: "smooth"
    });

}


// Handle donation form
document.getElementById("donationForm").addEventListener("submit", function(event) {

    event.preventDefault();


    // Get values from form

    const donorName = document.getElementById("donorName").value;

    const foodName = document.getElementById("foodName").value;

    const foodType = document.getElementById("foodType").value;

    const quantity = document.getElementById("quantity").value;

    const location = document.getElementById("location").value;

    const availableUntil = document.getElementById("availableUntil").value;


    // Create a new food card

    const foodContainer = document.querySelector(".food-container");


    const newFoodCard = document.createElement("div");

    newFoodCard.className = "food-card";


    newFoodCard.innerHTML = `

        <div class="food-image">
            🍱
        </div>

        <div class="food-info">

            <h3>${foodName}</h3>

            <p>🏪 ${donorName}</p>

            <p>📍 ${location}</p>

            <p>🍱 Quantity: ${quantity} meals</p>

            <p>🥗 Type: ${foodType}</p>

            <p class="time">
                ⏰ Available until ${availableUntil}
            </p>

            <button onclick="requestFood('${foodName}')">
                Request Food
            </button>

        </div>

    `;


    // Add new card to page

    foodContainer.appendChild(newFoodCard);


    // Show success message

    alert(
        "🎉 Donation added successfully!\n\n" +
        foodName +
        " has been added to the available food list."
    );


    // Clear form

    document.getElementById("donationForm").reset();


    // Scroll to available food

    document.getElementById("food").scrollIntoView({
        behavior: "smooth"
    });

});


// Request food

function requestFood(foodName) {

    alert(
        "Food request submitted successfully! ❤️\n\n" +
        "Food: " + foodName +
        "\n\n" +
        "Our team will contact you regarding pickup."
    );

}

