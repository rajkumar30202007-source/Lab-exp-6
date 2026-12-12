const loadButton = document.getElementById("loadButton");
const statusText = document.getElementById("status");
const restaurantSection = document.getElementById("restaurants");

// Create an element that holds plain text
function createText(tag, text) {
  const element = document.createElement(tag);
  element.textContent = text;
  return element;
}

// DOM manipulation: one card for each restaurant
function displayRestaurants(restaurants) {
  const cards = restaurants.map((restaurant) => {
    const card = document.createElement("article");
    card.className = "card";
    card.append(
      createText("h2", restaurant.name),
      createText("p", `Category: ${restaurant.category}`),
      createText("p", `Location: ${restaurant.location}`)
    );
    return card;
  });
  restaurantSection.replaceChildren(...cards);
}

// Fetch API with async/await and try...catch
async function loadRestaurants() {
  loadButton.disabled = true;
  statusText.className = "";
  statusText.textContent = "Loading restaurants...";

  try {
    const response = await fetch("restaurants.json");
    if (!response.ok) {
      throw new Error(`HTTP error ${response.status}`);
    }
    const restaurants = await response.json();
    displayRestaurants(restaurants);
    statusText.textContent = `${restaurants.length} restaurants loaded.`;
  } catch (error) {
    restaurantSection.replaceChildren();
    statusText.className = "error";
    statusText.textContent = `Could not load restaurants: ${error.message}`;
  } finally {
    loadButton.disabled = false;
  }
}

loadButton.addEventListener("click", loadRestaurants);
