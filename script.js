let currentPage = 1;
const fetchRecipie = async (search = '', limit = null) => {
    let res;
    if (limit === null) {
        res = await fetch(`https://dummyjson.com/recipes/search?q=${search}`);
    } else {
        res = await fetch(`https://dummyjson.com/recipes?limit=${limit}`);
    }

    const data = await res.json();
    console.log(data);

    const container = document.querySelector('.card-container');
    container.innerHTML = data?.recipes?.map(recipe => {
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

const searchRecipie = async () => {
    const btn = document.getElementById('search-btn');
    btn.addEventListener("click", () => {
        const searchKey = document.getElementById('search-input');
        fetchRecipie(searchKey.value);
    })
}


const handlePageChange = () => {
    const prevBtn = document.getElementById('prev-btn');
    prevBtn.addEventListener("click", () => {
        pageNoChange('prev');
    })
    const nextBtn = document.getElementById('next-btn');
    nextBtn.addEventListener("click", () => {
        pageNoChange('next');
    })
}


const pageNoChange = (action = undefined) => {
    if (currentPage >= 1) {
        if (action && action === 'prev') {
            if(currentPage === 1){
                return
            }
            currentPage = currentPage - 1;
        }
         if (action && action === 'next') {
            currentPage = currentPage + 1;
        } 

        const page = document.getElementById('page-num');
        page.innerHTML = currentPage;

        fetchRecipie('', currentPage * 5);
    }

}

pageNoChange();
fetchRecipie('', 5);
handlePageChange();
searchRecipie();