var ele = document.getElementById("home");
var productName = document.getElementById("productname");
var productDescription = document.getElementById("productdescription");
var preparationTime = document.getElementById("preparationtime");
var image = document.getElementById("image");
var firstColoumn = document.getElementById("firstcoloumn");
var Indregdients = document.getElementById("ingredientinfo");
var Instructions = document.getElementById("instructioninfo");
var calories = document.getElementById("calories");
var protein = document.getElementById("protein");
var fat = document.getElementById("fat");
var carbs = document.getElementById("carbs");
var sodium = document.getElementById("sodium");
var fiber = document.getElementById("fiber");
var chefTips = document.getElementById("cheftips");
var diffculty = document.getElementById("diffculty");
var origin = document.getElementById("origin");

var products = [
  {
    productName: "Chicken Ceaser",
    productImage: "./images/chicken-ceaser.jpg",
    rating: "4.6",
    reviews: "100",
    cookTime: "10 min",
    serveNumber: "3 people",
    preparationTime: "30",
    calories: "100 kcal",
    protein: "30 g",
    fat: "20 g",
    carbs: "30 g",
    sodium: "30 g",
    fiber: "30 g",
    diffculty: "easy",
    origin: "Indian",
    productDescription:
      "Vibrant and aromatic curry with vegetables and coconut milk",
    indregdients: [
      "2 cups romaine lettuce, chopped",
      "1/2 cup grilled chicken, sliced",
      "1/4 cup croutons",
      "2 tbsp grated Parmesan cheese",
      "2 tbsp Caesar dressing",
      "1/4 cup cherry tomatoes, halved",
      "1/4 cup cucumber, sliced",
      "1 tsp black pepper",
      "1 tsp lemon juice",
    ],
    instructions: [
      "Remove skillet from heat. Quickly pour in egg mixture while tossing pasta vigorously.",
      "Add reserved pasta water as needed to create a creamy sauce.",
      "Serve immediately with garnish.",
      "Store leftovers in refrigerator.",
    ],
    chefTips: [
      "Marinate chicken overnight for deeper flavor",
      "Use full-fat coconut cream for richest sauce",
      "Adjust spice level by varying the tikka paste amount",
      "Serve with naan bread and basmati rice",
    ],
  },
  {
    productName: "Thai Green Curry",
    productImage: "./images/download.jpg",
    rating: "4.5",
    reviews: "200",
    cookTime: "40 min",
    serveNumber: "4 people",
    preparationTime: "70",
    calories: "300 kcal",
    protein: "30 g",
    fat: "20 g",
    carbs: "40 g",
    sodium: "30 g",
    fiber: "10 g",
    diffculty: "medium",
    origin: "Indian",
    productDescription:
      "Wonderful and aromatic curry with vegetables and coconut milk",
    indregdients: [
      "1/2 cup of curry",
      "1/4 cup of coconut milk",
      "1/3 cup of chicken",
      "1/4 cup of bell pepper",
      "2 cloves of garlic, minced",
      "1 tsp ginger paste",
      "1 tbsp soy sauce",
      "1 tsp chili flakes",
      "1/2 tsp salt",
    ],
    instructions: [
      "Cook vegetables in coconut milk.",
      "Add curry paste and simmer for 15 minutes.",
      "Add protein of choice and cook through.",
      "Serve with jasmine rice.",
    ],
    chefTips: [
      "Use room temperature eggs for smoother sauce",
      "Add lime leaves for fragrance",
      "Balance sweetness with palm sugar",
      "Use fresh herbs for garnish",
    ],
  },
  {
    productName: "Beef Stroganoff",
    productImage: "./images/beef.jpg",
    rating: "4.7",
    reviews: "150",
    cookTime: "30 min",
    serveNumber: "4 people",
    preparationTime: "50",
    calories: "400 kcal",
    protein: "35 g",
    fat: "25 g",
    carbs: "45 g",
    sodium: "25 g",
    fiber: "5 g",
    diffculty: "medium",
    origin: "Russian",
    productDescription: "Classic beef stroganoff with creamy mushroom sauce",
    indregdients: [
      "500g beef",
      "200g mushrooms",
      "1 onion",
      "1 cup sour cream",
    ],
    instructions: [
      "Sauté onions and mushrooms.",
      "Add beef strips and cook until brown.",
      "Stir in sour cream and simmer.",
      "Serve with pasta or rice.",
    ],
    chefTips: [
      "Use tender cuts of beef",
      "Do not overcook the beef",
      "Add paprika for flavor",
      "Garnish with parsley",
    ],
  },
  {
    productName: "Vegetable Lasagna",
    productImage: "./images/lasanga.jpg",
    rating: "4.4",
    reviews: "90",
    cookTime: "60 min",
    serveNumber: "6 people",
    preparationTime: "80",
    calories: "350 kcal",
    protein: "15 g",
    fat: "20 g",
    carbs: "40 g",
    sodium: "20 g",
    fiber: "10 g",
    diffculty: "hard",
    origin: "Italian",
    productDescription:
      "Layers of pasta with vegetables and cheese baked to perfection",
    indregdients: [
      "Lasagna sheets",
      "Tomato sauce",
      "Zucchini",
      "Mozzarella cheese",
    ],
    instructions: [
      "Preheat oven to 180°C.",
      "Layer pasta, vegetables, and cheese.",
      "Bake for 45 minutes.",
      "Let it cool for 10 minutes before serving.",
    ],
    chefTips: [
      "Use fresh vegetables",
      "Pre-cook vegetables slightly",
      "Use a mix of cheeses for richness",
      "Let it rest before cutting",
    ],
  },
  {
    productName: "Shrimp Fried Rice",
    productImage: "./images/fried-rice.jpg",
    rating: "4.8",
    reviews: "250",
    cookTime: "20 min",
    serveNumber: "3 people",
    preparationTime: "45",
    calories: "500 kcal",
    protein: "25 g",
    fat: "15 g",
    carbs: "60 g",
    sodium: "35 g",
    fiber: "5 g",
    diffculty: "easy",
    origin: "Chinese",
    productDescription:
      "Quick and easy shrimp fried rice with vegetables and soy sauce",
    indregdients: [
      "1 cup rice",
      "200g shrimp",
      "1 cup mixed vegetables",
      "2 eggs",
    ],
    instructions: [
      "Cook rice and let it cool.",
      "Sauté shrimp and vegetables.",
      "Add rice and soy sauce, stir fry.",
      "Add scrambled eggs and mix thoroughly.",
    ],
    chefTips: [
      "Use day-old rice",
      "High heat works best",
      "Add sesame oil for aroma",
      "Garnish with green onions",
    ],
  },
  {
    productName: "Pancakes",
    productImage: "./images/pancake.jpg",
    rating: "4.3",
    reviews: "300",
  
    cookTime: "15 min",
    serveNumber: "4 people",
    preparationTime: "25",
    calories: "200 kcal",
    protein: "5 g",
    fat: "5 g",
    carbs: "35 g",
    sodium: "10 g",
    fiber: "2 g",
    diffculty: "easy",
    origin: "American",
    productDescription: "Fluffy and soft pancakes perfect for breakfast",
    indregdients: ["1 cup flour", "1 cup milk", "1 egg", "2 tbsp sugar"],
    instructions: [
      "Mix all ingredients into a smooth batter.",
      "Heat a non-stick pan and pour batter.",
      "Cook until bubbles form, flip and cook other side.",
      "Serve with syrup or fruit.",
    ],
    chefTips: [
      "Do not overmix batter",
      "Use fresh milk",
      "Cook on medium heat",
      "Serve immediately for best texture",
    ],
  },
];

var lastIndex = localStorage.getItem("lastIndex");
if (lastIndex === null) lastIndex = -1;
else lastIndex = Number(lastIndex);
display();
var contain;
function display() {
  contain = ``;
  var randomIndex;
  do {
    randomIndex = Math.floor(Math.random() * products.length);
  } while (randomIndex === lastIndex);

  lastIndex = randomIndex;

  localStorage.setItem("lastIndex", lastIndex);

  productName.innerText = products[randomIndex].productName;
  productDescription.innerText = products[randomIndex].productDescription;
  diffculty.innerText = products[randomIndex].diffculty;
  origin.innerText = products[randomIndex].origin;
  contain = renderImage(randomIndex);
  firstColoumn.innerHTML = contain;
  contain = ``;
  renderPrepationTime(randomIndex);

  contain = renderDinnerIngredients(products[randomIndex].indregdients);
  Indregdients.innerHTML = contain;
  contain = ``;

  contain = renderDinnerInstructions(products[randomIndex].instructions);
  Instructions.innerHTML = contain;
  contain = ``;

  renderNutrition(randomIndex);

  contain = renderChefTips(products[randomIndex].chefTips);
  chefTips.innerHTML = contain;
  contain = ``;
}
function renderImage(randomIndex) {
  var innerHtml = ``;
  innerHtml += `<img
              src="${products[randomIndex].productImage}"
              class="w-100 h-100 object-fit-cover"
              alt=""
            />

            <div
              class="rating-badge position-absolute px-3 py-1 bg-white rounded-pill d-flex align-items-center gap-2"
            >
              <i class="fa-solid fa-star star-icon f-16"></i>
              <span class="fw-bold text-black f-16">${products[randomIndex].rating}</span>
              <span class="reviews-number f-14"
                >(<span>${products[randomIndex].reviews}</span> reviews)</span
              >
            </div>
            <div
              class="timeline position-absolute p-3 rounded-3 bg-white d-flex gap-2 justify-content-around"
            >
              <div class="timeline-item text-center">
                <i class="fa-solid fa-clock f-20" style="color: #F54A00"></i>
                <p class="f-14 f-400 m-0 p-0 gray-clr">Prep Time</p>
                <p class="f-16 f-700 m-0 p-0">${products[randomIndex].preparationTime} <span>min</span></p>
              </div>
              <div class="timeline-item text-center">
                <i class="fa-solid fa-fire-burner f-20 red-clr"></i>
                <p class="f-14 f-400 m-0 p-0 gray-clr">Cook Time</p>
                <p class="f-16 f-700 m-0 p-0">${products[randomIndex].cookTime}</p>
              </div>
              <div class="timeline-item text-center">
                <i class="fa-solid fa-users f-20" style="color:#2051E7"></i>
                <p class="f-14 f-400 m-0 p-0 gray-clr">Servings</p>
                <p class="f-16 f-700 m-0 p-0">${products[randomIndex].serveNumber}</p>
              </div>
            </div>`;
  return innerHtml;
}
function renderNutrition(randomIndex) {
  protein.innerText = products[randomIndex].protein;
  fat.innerText = products[randomIndex].fat;
  sodium.innerText = products[randomIndex].sodium;
  calories.innerText = products[randomIndex].calories;
  carbs.innerText = products[randomIndex].carbs;
  fiber.innerText = products[randomIndex].fiber;
}
function renderPrepationTime(randomIndex) {
  if (Number(products[randomIndex].preparationTime) >= 45) {
    var inner = ``;
    inner += `<div class="preparation-time rounded-3 w-100 p-3">
                <div class="prep-time-info d-flex align-items-center gap-2">
                  <i class="fa-solid fa-triangle-exclamation f-20 red-clr"></i>
                  <div>
                    <p class="f-16 f-600 m-0 p-0 dark-red">Extended Preparation Time</p>
                    <p class="f-14 f-400 m-0 p-0 red-clr">
                      This recipe requires more than 45 minutes to prepare. Plan
                      accordingly!
                    </p>
                  </div>
                </div>
              </div>`;

    preparationTime.innerHTML = inner;
  } else {
    preparationTime.innerHTML = ``;
  }
}
function renderDinnerIngredients(ingredients) {
  var internalHtml = ``;
  for (var i = 0; i < ingredients.length; i++) {
    internalHtml += `<div
                          class="ingred-item d-flex align-items-center gap-2"
                        >
                          <div class="ing-circle">
                            <span>${i + 1}</span>
                          </div>
                          <p class="m-0 p-0 gray-clr">${ingredients[i]}</p>
                        </div>
                        `;
  }
  return internalHtml;
}
function renderDinnerInstructions(instructions) {
  var internalHtml = ``;
  for (var i = 0; i < instructions.length; i++) {
    internalHtml += `<div class="instruction-item d-flex align-items-center gap-3 p-0 m-0">
                          <div
                            class="small-box-l rounded-4 d-flex align-items-center justify-content-center flex-shrink-0"
                          >
                            <span class="f-20 f-700">${i + 1}</span>
                          </div>
                          <p class="f-16 f-400 m-0 p-0 mt-2 gray-clr">
                            ${instructions[i]}
                          </p>
                        </div>`;
  }
  return internalHtml;
}
function renderChefTips(tips) {
  var internalHtml = ``;
  for (var i = 0; i < tips.length; i++) {
    internalHtml += `<div
                        class="tip-item rounded-4 d-flex align-items-center gap-2 p-4"
                      >
                        <div class="ing-circle">
                          <i class="fa-solid fa-check"></i>
                        </div>
                        <p class="f-16 f-400 m-0 p-0 gray-clr">
                          ${tips[i]}
                        </p>
                      </div>`;
  }
  return internalHtml;
}
