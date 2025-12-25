//? Get all the recipes from the API and show them on the screen
let recipes;
function getRecipes(showData) {
    let url = "https://dummyjson.com/recipes";
    let xhr = new XMLHttpRequest();
    xhr.open('GET', url)
    xhr.send("")
    xhr.onreadystatechange = function () {
        if (xhr.readyState === 4 && xhr.status === 200) {
            let data = xhr.responseText
            data = JSON.parse(data)
            recipes = data.recipes;
            showData(null, recipes)
            console.log(recipes);
            
        }
    }
}
getRecipes(showData)

function showData(err, recipes) {
    console.log(recipes);
    
    const queryString = window.location.search
    const urlParams = new URLSearchParams(queryString)
    const recipeid = urlParams.get("id")

    //* Name
    document.getElementById("name").innerText=recipes[recipeid].name

    //* Image
    document.getElementById("recipe_img").setAttribute("src", recipes[recipeid].image)

    //* Ingredients
    let ingredients = recipes[recipeid].ingredients
let main_div_ingredients = document.getElementById("main_div_ingredients")
    for(let i=0; i<ingredients.length; i++){
    let ingred = document.createElement("div")
    ingred.setAttribute("class","col col-auto border border-2 border-secondary rounded text-center m-1")
    ingred.innerText = ingredients[i]
    main_div_ingredients.appendChild(ingred)
    }
    
    //* Instructions
    let instructions = recipes[recipeid].instructions
let main_div_instructions = document.getElementById("main_div_instructions")
    for(let i=0; i<instructions.length; i++){
    let instr = document.createElement("div")
    instr.setAttribute("class","col col-12 border border-2 border-secondary rounded m-1")
    instr.innerText = instructions[i]
    main_div_instructions.appendChild(instr)
    }

    //* Preparation Time
    document.getElementById("prepTime").innerText = recipes[recipeid].prepTimeMinutes

    //* Cook Time
    document.getElementById("cookTime").innerText = recipes[recipeid].cookTimeMinutes

    //* Difficulty
    document.getElementById("diff").innerText = recipes[recipeid].difficulty

    //* Rating
    document.getElementById("rate").innerText = recipes[recipeid].rating
    
}