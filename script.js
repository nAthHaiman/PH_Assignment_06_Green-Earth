// working for fetch all trees details

const loadEachTree = () => {
    manageSpin(true);
    fetch('https://openapi.programming-hero.com/api/plants')
        .then(res => res.json())
        .then(loadAll => displayFruitsDetails(loadAll.plants));
}

// working with spinner

const manageSpin = (status) => {
    if (status == true) {
        document.getElementById('spinner').classList.remove('hidden')
        document.getElementById('cat_card').classList.add('hidden')
    }
    else {
        document.getElementById('spinner').classList.add('hidden')
        document.getElementById('cat_card').classList.remove('hidden')
    }
}


// working for fetch all categories name

const loadFruits = () => {
    manageSpin(true);
    fetch('https://openapi.programming-hero.com/api/categories')
        .then(res => res.json())
        .then(loaded => displayFruitsName(loaded.categories));
}

// working for fetch details according data
const loadTDetails = (id) => {
    fetch(`https://openapi.programming-hero.com/api/plant/${id}`)
        .then(res => res.json())
        .then(Data => showModal(Data.plants));
}

const showModal = (element) => {

    const modalBox = document.getElementById("details-conatiner");
    modalBox.innerHTML = `
                <div id="cart" class=" rounded-2xl p-5  h-full">
                    <h3  class="font-semibold text-[20px] pt-2 pb-3">${element.name}</h3>
                    <img class="w-full h-60 object-cover  pb-3" src="${element.image}" alt="">
                     <p class = "pb-2" ><span class=" text-[18px] font-semibold pb-2 ">Price : </span>৳${element.price}</p>
                    <button class="pb-2"><span class = " text-[18px] font-semibold">Category : </span>${element.category}</button>
                    <p class="pb-2"><span class = " text-[18px] font-semibold">Description : </span>${element.description}</p>
                </div>
                `
    document.getElementById("my_modal_5").showModal();

}


// working for remove all clicked 

const removeactive = () => {
    const getCatALL = document.querySelectorAll('.categ-click');
    getCatALL.forEach(indiCat => indiCat.classList.remove('active'));
}



// working for fetch all data of internal category

const loadEveryFruitCat = (id) => {
    // console.log(id);
    manageSpin(true);
    fetch(`https://openapi.programming-hero.com/api/category/${id}`)
        .then(res => res.json())
        .then(eachData => {
            removeactive();
            const catchCat = document.getElementById(`cat-id-${id}`)
            console.log(catchCat);
            catchCat.classList.add('active');
            displayFruitsDetails(eachData.plants);
        })
}

// load single data for cart
const loadsingleCat = (id) => {
    console.log(id);
    fetch(`https://openapi.programming-hero.com/api/plant/${id}`)
        .then(res => res.json())
        .then(singleData => addToCart(singleData.plants));
}

// add clicked data to cart

let total = 0;
const addToCart = (single) => {
    console.log(single);


    const getSingleData = document.getElementById('cartContainer');
    const getCartTotal = document.getElementById('cartTotal');

    const addDiv = document.createElement('div')


    addDiv.innerHTML = `
                      <div class="bg-green-100 flex justify-between items-center ps-1.5 pr-1.5">
                    <div>
                        <h3 class="font-bold ">${single.name}</h3>
                        <p>৳${single.price}</p>
                    </div>
                    <p onclick="handleDelete(this , ${single.price}  )" > <i class="fa-solid fa-xmark" style="color: #bf0808;"></i></p>
                     </div>
                    
        `
    //this diey bujhacche oi DOM element means P

    getSingleData.appendChild(addDiv);

    total = single.price + total;
    getCartTotal.innerText = `Total : ${total}`

    alert(`${single.name} added to the cart`);

}

const handleDelete = (deleteId, price) => {
    deleteId.parentElement.parentElement.remove();

    total = total - price;
    document.getElementById('cartTotal').innerText = `Total : ${total}`;
}

const displayFruitsDetails = (trees) => {
    // console.log(trees)

    const eachFruitsContain = document.getElementById('cat_card')
    eachFruitsContain.innerHTML = ' '

    trees.forEach(each => {
        const eachFruitDiv = document.createElement('div');
        // console.log(each)
        eachFruitDiv.innerHTML = `
                     <div id="cart" class=" rounded-2xl bg-white border-1 border-gray-200 max-w-[350px] p-5 items-stretch flex flex-col justify-between h-full">
                    <img class="w-full h-40 object-cover" src="${each.image}" alt="">
                    <h3 onClick="loadTDetails(${each.id})" class="font-semibold text-[16px] pt-5 pb-3">${each.name}</h3>
                    <p class="pb-2">${each.description}</p>
                    <div class="flex justify-between pb-3">
                        <button class="bg-[#DCFCE7]">${each.category}</button>
                        <p><span class=" text-[14px] ">৳</span>${each.price}</p>
                    </div>
                    <a alert onclick="loadsingleCat(${each.id})"  class="btn border-0 rounded-4xl bg-[#15803D] text-white w-full">Add To Cart</a>
                </div>

        `

        eachFruitsContain.append(eachFruitDiv)

    })
    manageSpin(false);

}




// connect the fetching element and add fetched categories to html
const displayFruitsName = (categories) => {

    const allFruitsContain = document.getElementById("cat_load")
    allFruitsContain.innerHTML = ' '

    categories.forEach(categ => {
        const fruitsli = document.createElement('li');
        fruitsli.innerHTML = `
        
        <li id="cat-id-${categ.id}" class="text-[18px] text-center py-1.5 categ-click hover:bg-green-600" onclick="loadEveryFruitCat(${categ.id})">${categ.category_name}</li>
    
    `
        allFruitsContain.append(fruitsli);
    });
    manageSpin(false);

}



loadFruits();
loadEachTree();