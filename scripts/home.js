//? Get all the recipes from the API and show them on the screen
let recipes;
function getRecipes(showData, showSlider) {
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
            showSlider(null, recipes)
        }
    }
}
getRecipes(showData, showSlider)


//?S Show recipes on the page
function showData(err, recipes) {

    let mainDiv = document.getElementById("mainDiv")
    for (let i = 0; i < recipes.length; i++) {
        mainDiv.innerHTML += `
<div class="col offset-sm-1">
                <a href="./recipe.html?id=`+i+`" style="text-decoration: none;">
                    <div class="card m-4" style="width: 18rem; height: 35rem;">
                        <img src="` + recipes[i].image + `"
                            class="card-img-top" alt="...">
                        <div class="card-body" style="background-color: #FFDAB9;">
                            <h3 class="card-title">`+ recipes[i].name + `</h3>
                            <p>
                                <b>Preparation Time: </b>`+ recipes[i].prepTimeMinutes + ` mins  
                            </p>
                            <p>
                                <b>Cook Time: </b>`+ recipes[i].cookTimeMinutes + `   mins
                            </p>                   
                            <p>
                                <b>Difficulty: </b>`+ recipes[i].difficulty + `  
                            </p>
                            <p>
                                <b>Rating: </b>`+ recipes[i].rating + `  
                            </p>         
                        </div>
                    </div>
                </a>
            </div>
`

    }


}


//? Slider
function showSlider(err, recipes) {
    let random;
    let slider = document.getElementById('slider')
    setInterval(() => {
        random = Math.floor(Math.random() * recipes.length)
        console.log(random);
        slider.innerHTML = `
        <h1 class="p-4" style="font-family: Playfair Display, serif; color: #6E6E6E";>Cook with love, serve with joy </h1>
    <div class="fade p-4">
                <img src="`+recipes[random].image   +`" style="width:500px; height:300px">
            </div>
    `

    }, 5000);
}
