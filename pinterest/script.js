let arr = [
  {
    name: "Petals of roses", image: "https://plus.unsplash.com/premium_photo-1669997826684-785d9039f547?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OXx8cm9zZXN8ZW58MHx8MHx8fDA%3D"
  }, {
    name: "Animals of town", image: "https://plus.unsplash.com/premium_photo-1667760701811-e61a571c021e?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTd8fGFuaW1hbHMlMjBvZiUyMHRvd258ZW58MHx8MHx8fDA%3D"
  }, {
    name: "The crowd of city", image: "https://images.unsplash.com/photo-1698907432487-f99fa6a91c0f?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8dGhlJTIwY3Jvd2QlMjBvZiUyMGNpdHl8ZW58MHx8MHx8fDA%3D"
  }, {
    name: "Fruits of planet", image: "https://images.unsplash.com/photo-1692728421482-e72c9e4ce7bf?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8ZnJ1aXRlcyUyMG9mJTIwcGxhbmV0fGVufDB8fDB8fHww"
  }, {
    name: "Orange peeled", image: "https://plus.unsplash.com/premium_photo-1663926403396-6d9831ce6a1d?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8b3JhbmdlJTIwcGVlbGVkfGVufDB8fDB8fHww"
  },
  {
    name: "Photos", image: "https://plus.unsplash.com/premium_photo-1698117059857-afdb96271acc?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8ZGlmZmVyZW50JTIwaW1hZ2VzfGVufDB8fDB8fHww"
  },
  {
    name: "Ice Hills", image: "https://images.unsplash.com/photo-1581932049545-3ebf0958196f?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTF8fGRpZmZlcmVudCUyMGltYWdlc3xlbnwwfHwwfHx8MA%3D%3D"
  },
  {
    name: "Pink Window Outline", image: "https://images.unsplash.com/photo-1544347120-e7b25160378a?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8ZGlmZmVyZW50JTIwaW1hZ2VzfGVufDB8fDB8fHww"
  },

]

function showTheCards() {
  let clutter = ""
  arr.forEach(function (obj) {
    clutter += `<div class="box">
        <img class="cursor-pointer" src="${obj.image}" alt="image">
        <div class="caption">Lorem ipsum </div>
    </div>`;
  })
  document.querySelector(".container").innerHTML = clutter;

}

function handelSearch() {
  let input = document.querySelector("#searchinput");
  input.addEventListener("focus", function () {
    document.querySelector(".overlay").style.display = "block";
  })

  input.addEventListener("blur", function () {
    document.querySelector(".overlay").style.display = "none";
  })

  input.addEventListener("input", function () {
    const filteredArray = arr.filter(obj => obj.name.toLowerCase().startsWith(input.value));
    let clutter = ""
    filteredArray.forEach(function (obj) {
      clutter += `<div class="res flex px-8 py-3">
            <i class="ri-search-line font-semibold mr-5"></i>
            <h3 class="font-semibold">${obj.name}</h3>
        </div>`
    })
    document.querySelector(".searchdata").style.display = "block"
    document.querySelector(".searchdata").innerHTML = clutter
  })
}


handelSearch()
showTheCards()