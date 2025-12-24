//? Get all the recipes from the API and shoe them on the screen
let recipes;
function getRecipes(showData){
    //* Getting data form the API
    let url = "https://dummyjson.com/recipes";
    let xhr = new XMLHttpRequest();
    xhr.open('GET',url)
    xhr.send("")
    xhr.onreadystatechange = function(){
        if(xhr.readyState ===4 && xhr.status === 200){
            let data = xhr.responseText
            data = JSON.parse(data)    
            recipes = data.recipes;      
//            console.log(recipes);
            showData(null, recipes)
        }
    }
    //* Showing data on the screen
}
getRecipes(showData)


//?S Show recipes on the page

function showData(err, recipes) {
    console.log(recipes[1]);
    
    let mainDiv = document.getElementById("mainDiv")
    for(let i=0; i<recipes.length; i++){
            mainDiv.innerHTML += `
<div class="col offset-sm-1">
                <a href="#" style="text-decoration: none;">
                    <div class="card m-4" style="width: 18rem; height: 35rem;">
                        <img src="` + recipes[i].image +`"
                            class="card-img-top" alt="...">
                        <div class="card-body" style="background-color: lavender;">
                            <h3 class="card-title">`+recipes[i].name +`</h3>
                            <p>
                                <b>Preparation Time: </b>`+recipes[i].prepTimeMinutes + ` mins  
                            </p>
                            <p>
                                <b>Cook Time: </b>`+recipes[i].cookTimeMinutes+`   mins
                            </p>                   
                            <p>
                                <b>Difficulty: </b>`+recipes[i].difficulty+`  
                            </p>
                            <p>
                                <b>Rating: </b>`+recipes[i].rating+`  
                            </p>         
                        </div>
                    </div>
                </a>
            </div>
`
    
}

    
}

