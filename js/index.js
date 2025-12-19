var imgSection = document.getElementById("img-section");
var title = document.getElementById("title");
var warningMessage = document.getElementById("warning-message");
var ingredientsList = document.getElementById("ingredients");
var instructionsList = document.getElementById("instructions");
var nutritionList = document.getElementById("nutrition");
var chefList = document.getElementById("chef");

function getRandomIndex() {
    return Math.floor(Math.random() * recipes.length);
}

function displayWarningMessage(prepTime, cookTime) {
    const prep = parseInt(prepTime) || 0;
    const cook = parseInt(cookTime) || 0;
    var totalTime = prep + cook;

    if (totalTime > 45) {
        warningMessage.classList.remove("d-none");
    } else {
        warningMessage.classList.add("d-none");
    }
}

function getimgSection(recipe){
    return `<div class="dinner-img w-100 h-100 d-flex justify-content-center align-items-center">
                <img src="images/${recipe.imgCover}" alt="Dinner Image">
            </div>
            <div class="position-absolute top-0 bottom-0 d-flex flex-column justify-content-between  p-4 w-100">
                <div class="d-flex">
                    <div class="px-3 py-2 rounded-5 bg-white d-flex align-items-center">
                        <i class="fa fa-star me-2 fs-14 fs-md-16 text-yellow-400"></i>
                        <span class="me-2 fs-14 fs-md-16 fw-bold">${recipe.ratingsAverage}</span>
                        <span class="fs-12 fs-md-14 text-gray-500">(${recipe.ratingsQuantity} reviews)</span>
                    </div>
                </div>
                <div class="p-3 p-md-4 rounded-4 bg-white d-flex justify-content-around w-100">
                    <div class="text-center">
                        <i class="fa fa-clock fs-18 fs-md-24 text-orange-500"></i>
                        <p class="fs-12 fs-md-14 text-gray-500">Prep Time</p>
                        <p class="fs-14 fs-md-16 fw-bold">${recipe.prepTime}</p>
                    </div>
                    <div class="text-center">
                        <i class="fa fa-fire-burner fs-18 fs-md-24 text-red-500"></i>
                        <p class="fs-12 fs-md-14 text-gray-500">Cook Time</p>
                        <p class="fs-14 fs-md-16 fw-bold">${recipe.cookTime}</p>
                    </div>
                    <div class="text-center">
                        <i class="fa fa-users fs-18 fs-md-24 text-blue-500"></i>
                        <p class="fs-12 fs-md-14 text-gray-500">Servings</p>
                        <p class="fs-14 fs-md-16 fw-bold">${recipe.servings}</p>
                    </div>
                </div>
            </div>`;
}

function getTitle(recipe){
    return ` 
    <div class="order-1 order-md-0">
                <div class="mb-2">
                    <span
                        class="fs-12 fw-600 px-3 py-1 rounded-5 me-2 text-green-700 bg-green-100">${recipe.difficulty}</span>
                    <span
                        class="fs-12 fw-600 px-3 py-1 rounded-5 text-blue-700 bg-blue-100">${recipe.category}</span>
                </div>
                <h2 class="pt-1 mb-2 fw-bold fs-24 fs-md-36 text-gray-900 ">${recipe.name}</h2>
                <p class="text-gray-600 fs-14 fs-md-18">${recipe.description}
                </p>
            </div>
            <div class="btns d-flex order-0 align-self-end align-self-md-center">
                <button class="btn me-1 radius-xl transition-2 bg-orange-100">
                    <i class="fa fa-bookmark text-orange-600"></i>
                </button>
                <button class="btn radius-xl transition-2 bg-orange-100">
                    <i class="fa fa-share-nodes text-orange-600"></i>
                </button>
            </div>`;
}

function getIngredientsList(recipe) {
    var ingredientsListData = "";
    for (var j = 0; j < recipe.ingredients.length; j++) {
        ingredientsListData += `
            <div class="d-flex align-items-center mb-12">
                <div class="num rounded-circle me-2 text-white bg-orange-500 fs-12 fw-bolder d-flex justify-content-center align-items-center">${j + 1}</div>
                <div class="ps-1 text-gray-700">${recipe.ingredients[j]}</div>
            </div>`;
    }
    return ingredientsListData;
}

function getInstructionsList(recipe) {
    var instructionsListData = "";
    for (var j = 0; j < recipe.instructions.length; j++) {
        instructionsListData +=`
            <div class="d-flex mb-4 align-items-center">
                <div class="icon me-3 rounded-4 fs-20 text-white bg-orange-500 fw-bolder d-flex justify-content-center align-items-center">
                    ${j + 1}
                </div>
                <div class="text-gray-700">
                    ${recipe.instructions[j]}
                </div>
            </div>`;
    }
    return instructionsListData;
}

function getNutritionList(recipe) {
    return `<div class="col-md-6">
                <div
                    class="bg-gray-50 radius-xl p-3 d-flex justify-content-between align-items-center">
                    <div class="d-flex align-items-center">
                        <div
                            class="icon rounded-3 bg-orange-100 d-flex justify-content-center align-items-center me-2">
                            <i class="fa fa-fire text-orange-600 "></i>
                        </div>
                        <span
                            class="ms-1 text-gray-700 fs-12 fs-md-16 fw-medium">Calories</span>
                    </div>
                    <h3 class="text-gray-900 fs-16 fs-md-20 fw-bold">${recipe.nutrition.calories}</h3>
                </div>
            </div>
            <div class="col-md-6">
                <div
                    class="bg-gray-50 radius-xl p-3 d-flex justify-content-between align-items-center">
                    <div class="d-flex align-items-center">
                        <div
                            class="icon rounded-3 bg-blue-100 d-flex justify-content-center align-items-center me-2">
                            <i class="fa fa-dumbbell text-blue-600"></i>
                        </div>
                        <span
                            class="ms-1 text-gray-700 fs-12 fs-md-16 fw-medium">Protein</span>
                    </div>
                    <h3 class="text-gray-900 fs-16 fs-md-20 fw-bold">${recipe.nutrition.protein}</h3>
                </div>
            </div>
            <div class="col-md-6">
                <div
                    class="bg-gray-50 radius-xl p-3 d-flex justify-content-between align-items-center">
                    <div class="d-flex align-items-center">
                        <div
                            class="icon rounded-3 bg-yellow-100 d-flex justify-content-center align-items-center me-2">
                            <i class="fa fa-wheat-awn text-yellow-600"></i>
                        </div>
                        <span
                            class="ms-1 text-gray-700 fs-12 fs-md-16 fw-medium">Carbohydrates</span>
                    </div>
                    <h3 class="text-gray-900 fs-16 fs-md-20 fw-bold">${recipe.nutrition.carbs}</h3>
                </div>
            </div>
            <div class="col-md-6">
                <div
                    class="bg-gray-50 radius-xl p-3 d-flex justify-content-between align-items-center">
                    <div class="d-flex align-items-center">
                        <div
                            class="icon rounded-3 bg-red-100 d-flex justify-content-center align-items-center me-2">
                            <i class="fa fa-droplet text-red-600"></i>
                        </div>
                        <span
                            class="ms-1 text-gray-700 fs-12 fs-md-16 fw-medium">Fat</span>
                    </div>
                    <h3 class="text-gray-900 fs-16 fs-md-20 fw-bold">${recipe.nutrition.fat}</h3>
                </div>
            </div>
            <div class="col-md-6">
                <div
                    class="bg-gray-50 radius-xl p-3 d-flex justify-content-between align-items-center">
                    <div class="d-flex align-items-center">
                        <div
                            class="icon rounded-3 bg-green-100 d-flex justify-content-center align-items-center me-2">
                            <i class="fa fa-seedling text-green-600"></i>
                        </div>
                        <span
                            class="ms-1 text-gray-700 fs-12 fs-md-16 fw-medium">Fiber</span>
                    </div>
                    <h3 class="text-gray-900 fs-16 fs-md-20 fw-bold">${recipe.nutrition.fiber}</h3>
                </div>
            </div>
            <div class="col-md-6">
                <div
                    class="bg-gray-50 radius-xl p-3 d-flex justify-content-between align-items-center">
                    <div class="d-flex align-items-center">
                        <div
                            class="icon rounded-3 bg-pink-100 d-flex justify-content-center align-items-center me-2">
                            <i class="fa fa-cube text-pink-600"></i>
                        </div>
                        <span
                            class="ms-1 text-gray-700 fs-12 fs-md-16 fw-medium">Sodium</span>
                    </div>
                    <h3 class="text-gray-900 fs-16 fs-md-20 fw-bold">${recipe.nutrition.sodium}</h3>
                </div>
            </div>`;
}

function getchefList(recipe) {
    var chefListData = "";
    for (var j = 0; j < recipe.tips.length; j++) {
        chefListData += `<div class="col-12">
                            <div class="p-2 p-lg-3 border-start border-4 border-amber-400 radius-xl bg-amber-50">
                                <div class="p-1 d-flex align-items-center">
                                    <i class="fa fa-circle-check text-amber-600 fs-5 me-2"></i>
                                    <p class="text-gray-700 fs-14 fs-md-16">${recipe.tips[j]}</p>
                                </div>
                            </div>
                        </div>`;
    }
    return chefListData;
}

function displayReciepe() {

    var i = getRandomIndex();
    var recipe = recipes[i];

    displayWarningMessage(recipe.prepTime, recipe.cookTime);
    
    imgSection.innerHTML = getimgSection(recipe);
    title.innerHTML = getTitle(recipe);
    ingredientsList.innerHTML = getIngredientsList(recipe);
    instructionsList.innerHTML = getInstructionsList(recipe);
    nutritionList.innerHTML = getNutritionList(recipe);
    chefList.innerHTML = getchefList(recipe);
}

displayReciepe();
