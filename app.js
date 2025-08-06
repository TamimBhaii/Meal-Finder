document.getElementById("search-btn").addEventListener("click", searchMeal);

function searchMeal() {
    const query = document.getElementById("search-input").value.trim();
    const mealList = document.getElementById("meal-list");
    const modal = document.getElementById("meal-modal");

    mealList.innerHTML = "";
    closeModal();

    if (!query) return;

    fetch(`https://www.themealdb.com/api/json/v1/1/search.php?s=${query}`)
        .then(res => res.json())
        .then(data => {
            if (!data.meals) {
                mealList.innerHTML = `<div class="not-found">Item not found!</div>`;
                return;
            }

            data.meals.forEach(meal => {
                const mealItem = document.createElement("div");
                mealItem.className = "meal-item";

                mealItem.innerHTML = `
                    <img src="${meal.strMealThumb}" alt="${meal.strMeal}">
                    <h3>${meal.strMeal}</h3>
                    <button class="view-btn" onclick="viewDetails(${meal.idMeal})">View Meal</button>
                `;

                mealList.appendChild(mealItem);
            });
        });
}

function viewDetails(mealID) {
    const modal = document.getElementById("meal-modal");
    const modalDetails = document.getElementById("modal-details");

    fetch(`https://www.themealdb.com/api/json/v1/1/lookup.php?i=${mealID}`)
        .then(res => res.json())
        .then(data => {
            const meal = data.meals[0];

            modalDetails.innerHTML = `
                <img src="${meal.strMealThumb}" alt="${meal.strMeal}">
                <h2>${meal.strMeal}</h2>
                <p><strong>Category:</strong> ${meal.strCategory}</p>
                <p><strong>Area:</strong> ${meal.strArea}</p>
                <p><strong>Instructions:</strong> ${meal.strInstructions.slice(0, 300)}...</p>
            `;

            modal.classList.remove("hidden");
        });
}

function closeModal() {
    document.getElementById("meal-modal").classList.add("hidden");
}
