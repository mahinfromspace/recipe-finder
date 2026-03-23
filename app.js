import keyWordFormat from "./keyword.js";
const searchBox = document.querySelector("#searchBox");
const form = document.querySelector("form");
const resultCount = document.querySelector(".resultCount h2")
const resultCountInner = document.querySelector(".resultCount h2 span")
const recipeList = document.querySelector(".recipe-wrap");
form.addEventListener("submit", async (evt) => {
    evt.preventDefault();
    resultCount.innerText = "Searching"
    recipeList.innerHTML = ""

    let searchedKey = searchBox.value;
    if (searchedKey) {
        try {
            let recipies = await searchRecipe(searchedKey);
            console.log(recipies)
            if (recipies.meals != null) {
                recipies.meals.forEach(element => {
                    resultCount.innerHTML = `Search Results for "${searchedKey}"`;

                    addRecipe(element)


                });
            } else {
                throw new Error("Coulsssd not find it")
            }
        } catch (err) {
            resultCount.innerText = err
        }
    } else {
        resultCount.innerText = "Invalid Dish Name"
    }



})
async function addRecipe(element) {
    const recipe = document.createElement("div")
    recipe.classList.add("recipe");
    console.log(element)
    const recipeImg = document.createElement("img")
    recipeImg.src = element.strMealThumb;

    const recipeNameWrap = document.createElement("div");
    recipeNameWrap.classList.add("text-container")
    const recipeName = document.createElement("h5");
    recipeName.innerText = element.strMeal;
    recipeNameWrap.append(recipeName);

    recipe.append(recipeImg);
    recipe.append(recipeNameWrap);

    recipeList.append(recipe)
}


async function searchRecipe(keyword) {
    keyword = keyWordFormat(keyword)
    const url = `https://www.themealdb.com/api/json/v1/1/filter.php?i=${keyword}`;
    const response = await fetch(url);
    const data = response.json();
    return data
}

