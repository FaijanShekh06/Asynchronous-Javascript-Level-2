let products = [
  {
    name: "Blue Chair",
    headline: "Lakdi ka stool",
    price: "10,000",
    image: "https://images.unsplash.com/photo-1503602642458-232111445657?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8c3Rvb2x8ZW58MHx8MHx8fDA%3D",
  },
  {
    name: "White Chair",
    headline: "Soft like Cloud",
    price: "15,000",
    image: "https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8c3Rvb2wlMjBzb2Z0fGVufDB8fDB8fHww",
  },
  {
    name: "Traditional Chair",
    headline: "Looks very old",
    price: "16,500",
    image: "https://images.unsplash.com/photo-1730373451883-45a448eb9bfc?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8dHJhZGl0aW5hbCUyMGNoYWlyfGVufDB8fDB8fHww",
  },
];

let populars = [{
  name: "Yellow Chair",
  headline: "Yellow soft chair",
  price: "10,000",
  image: "https://plus.unsplash.com/premium_photo-1705169612592-32610774a5d0?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8Y2hhaXJ8ZW58MHx8MHx8fDA%3D",
},
{
  name: "Red Chair",
  headline: "Soft like Cloud",
  price: "15,000",
  image: "https://plus.unsplash.com/premium_photo-1750507176323-42aacfa5e1b3?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8Y29sb3JpbmclMjBjaGFpcnxlbnwwfHwwfHx8MA%3D%3D",
},
{
  name: "Office Chair",
  headline: "Looks very old",
  price: "16,500",
  image: "https://images.unsplash.com/photo-1505797149-43b0069ec26b?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8b2ZmaWNlJTIwY2hhaXJ8ZW58MHx8MHx8fDA%3D",
},];

let cart = [];

function addProducts() {
  let clutter = ""
  products.forEach(function (product, index) {
    clutter += `<div class="product w-fit rounded-xl p-2 bg-white">
        <div class="image w-[14rem] h-[13rem] bg-zinc-200 rounded-xl overflow-hidden"><img class="w-full h-full object-cover " src="${product.image}" /></div>
        <div class="data w-full px-2 py-5">
          <h1 class="font-semibold text-xl leading-none tracking-tight">${product.name}</h1>
          <div class="flex justify-between w-full items-center mt-2">
            <div class="w-1/2">
              <h3 class="font-semibold opacity-20">${product.headline}</h3>
              <h4 class="font-semibold mt-2">&#8377; ${product.price}</h4>
            </div>
            <button data-index="${index}" class="add w-10 h-10 rounded-full shader text-yellow-400"><i data-index="${index}" class="add ri-add-line"></i></button>
          </div>
        </div>
      </div>`
  })
  document.querySelector(".products").innerHTML = clutter
}

function addPopularProducts() {
  let clutter = ""
  populars.forEach(function (product) {
    clutter += `<div class="popular bg-white p-2 rounded-2xl flex items-start gap-3 w-[60%] flex-shrink-0">
          <div class="w-20 h-20 bg-red-500 flex-shrink-0 rounded-2xl border-4 border-white overflow-hidden">
            <img class="w-full h-full object-cover"
              src="${product.image}"
              alt="">
          </div>
          <div class="data py-2 w-full">
            <h1 class="leading-none font-semibold">${product.name}</h1>
            <h4 class="leading-none mt-2 text-sm font-semibold opacity-20">${product.headline}</h4>
            <h4 class="mt-3 font-semibold text-zinc-500">&#8377; ${product.price}</h4>
          </div>
        </div>`
  })
  document.querySelector(".populars").innerHTML = clutter
}

function addToCart() {
  document.querySelector(".products").addEventListener("click", function (details) {
    if (details.target.classList.contains('add')) {
      cart.push(products[
        details.target.dataset.index])
    }

  })
}

function showCart() {
  document.querySelector(".carticon").addEventListener("click", function () {
    document.querySelector(".cartexpnd").style.display = "block"

    let clutter = ""
    cart.forEach(function (prod, index) {
      clutter += `<div class="flex gap-2 bg-white p-2 rounded-lg">
          <div class="w-10 h-10 flex-shrink-0 rounded-lg bg-red-500 overflow-hidden">
          <img class="w-full h-full object-cover " src="${prod.image}" /></div>
          <div>
            <h3 class="font-semibold">${prod.name}</h3>
            <h5 class="text-sm font-semibold opacity-80">&#8377; ${prod.price}</h5>
          </div>
        </div>`
    })
    document.querySelector(".cartexpnd").innerHTML = clutter
  })
}

showCart();
addToCart();
addPopularProducts();
addProducts();
