const container = document.querySelector('.card-container');
const statusText = document.getElementById('search-status');
let latestRequest = 0;

const renderRecipes = (recipes) => {
    container.innerHTML = recipes.map(recipe => {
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
};

const fetchRecipe = async (search = '') => {
    // Ignore slow responses that arrive after a newer search has started
    const request = ++latestRequest;

    try {
        const res = await fetch(`https://dummyjson.com/recipes/search?q=${encodeURIComponent(search)}`);
        if (!res.ok) throw new Error(`Request failed: ${res.status}`);
        const data = await res.json();
        if (request !== latestRequest) return;

        renderRecipes(data.recipes);
        statusText.textContent = data.recipes.length ? '' : `No recipes found for "${search}".`;
    } catch (error) {
        if (request !== latestRequest) return;
        console.error(error);
        container.innerHTML = '';
        statusText.textContent = 'Could not load recipes. Please try again.';
    }
};

document.getElementById('search-form').addEventListener('submit', async (event) => {
    event.preventDefault();
    await fetchRecipe(document.getElementById('search-input').value.trim());
    document.getElementById('recipes').scrollIntoView();
});

fetchRecipe();
