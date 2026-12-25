const fetchRecipie = async (search='') => {
    const res = await fetch(`https://dummyjson.com/recipes/search?q=${search}`);
    const data = await res.json();

    const container = document.querySelector('.card-container');
    container.innerHTML = data.recipes.map(recipe => {
        return `
            <div class="card">
            <div>
                <img class="card-img" src="${recipe.image}" alt="">
            </div>
            <div class="card-details">
                <h1>${recipe.name}</h1>
                <div>
                    <span>Rating:</span>
                    <h3>${recipe.rating}</h3>
                </div>

                <p>Calories Per Serving: ${recipe.caloriesPerServing}</p>
            </div>
        </div>
        `;
    }).join("");

}

fetchRecipie();

const searchRecipie = async ()=>{
    const btn = document.getElementById('search-btn');
    btn.addEventListener("click",()=>{
        const searchKey = document.getElementById('search-input');
        fetchRecipie(searchKey.value);
    })
    console.log(btn);
}

searchRecipie();