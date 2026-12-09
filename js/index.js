const elResult = document.querySelector(".result")
const elList = document.querySelector(".list")
const elSelect = document.querySelector(".select")
const elForm = document.querySelector(".form")
const savelist = document.querySelector(".save-list")

elResult.textContent = films.length
let genres = []
let saved = []



//render movies
function renderMovies(movies) {
    movies.forEach(item => {
        //yaratilgan elementlar
        const newCard = document.createElement("div")
        const newImage = document.createElement("img")
        const innerBox = document.createElement("div")
        const newTitle = document.createElement("h4")
        const newText = document.createElement("p")
        const newBtn = document.createElement("button")

        //atribute qoshildi 
        newImage.setAttribute("src", item.poster)
        newCard.setAttribute("class", "bg-white rounded-2xl shadow-2xl")
        newImage.setAttribute("class", "rounded-t-2xl w-full h-[400px]")
        innerBox.setAttribute("class", "p-5")
        newTitle.setAttribute("class", "text-2xl mb-4 font-bold")
        newText.setAttribute("class", "text-base font-semibold mb-7")
        newBtn.setAttribute("class", "btn mt-7 saved-btn")


        //film janrlari
        const genreList = document.createElement("ul")

        item.genres.forEach((genre) => {
            const newLi = document.createElement("li")

            newLi.textContent = genre
            if (!genres.includes(genre)) {
                genres.push(genre)
            }

            genreList.appendChild(newLi)
        })

        //text content 
        newTitle.textContent = item.title.length > 15 ? item.title.slice(0, 15) + "..." : item.title
        newText.textContent = item.overview.slice(0, 55) + "..."
        newBtn.textContent = "Bookmark"


        //dataset
        newBtn.dataset.savedBtn = item.id

        //append child 
        innerBox.appendChild(newTitle)
        innerBox.appendChild(newText)
        innerBox.appendChild(genreList)
        innerBox.appendChild(newBtn)
        newCard.appendChild(newImage)
        newCard.appendChild(innerBox)
        elList.appendChild(newCard)
    })
}
renderMovies(films)

//render genres
genres.forEach((genre) => {
    const option = document.createElement("option")

    option.textContent = genre

    elSelect.appendChild(option)
})


elForm.addEventListener("submit", function (event) {
    event.preventDefault()

    const selectValue = elSelect.value

    let foundMovies = []

    films.forEach((movie) => {
        if (movie.genres.includes(selectValue)) {
            foundMovies.push(movie)
        }
    })
    elList.innerHTML = null
    renderMovies(foundMovies)
})

elList.setAttribute("class", "grid grid-cols-1 md:grid-cols-4 gap-5 mt-5")

//saved button
//saved button
elList.addEventListener("click", function (event) {
    if (event.target.matches(".saved-btn")) {
        const foundDataset = event.target.dataset.savedBtn
        const foundMovie = films.find((film) => String(film.id) === foundDataset)

        if (!foundMovie) return

        const isSaved = saved.some((movie) => String(movie.id) === String(foundMovie.id))
        if (!isSaved) {
            saved.push(foundMovie)
        }

        rendersave(saved)
    }
})

function rendersave (list){
    savelist.innerHTML = null
    list.forEach((saqlangan) => {
        const newDiv = document.createElement("div")
        const newh4 = document.createElement("h4")
        const newbtn = document.createElement("button")

        // Inline style: Tailwind build kerak emas
        newDiv.style.cssText = "display:flex; align-items:center; justify-content:space-between; background:#fff; padding:8px; border-radius:16px; box-shadow:0 4px 12px rgba(0,0,0,0.12); width:640px; max-width:100%; margin-bottom:12px;"
        newh4.style.cssText = "font-weight:600; padding-left:8px; color:#000;"
        newbtn.style.cssText = "background:#fb2c36; color:#fff; padding:12px 24px; border-radius:9999px; cursor:pointer; border:none;"

        newh4.textContent = saqlangan.title
        newbtn.textContent = "Delete"

        newbtn.dataset.deleteBtn = saqlangan.id

        newDiv.appendChild(newh4)
        newDiv.appendChild(newbtn)
        savelist.appendChild(newDiv)
    })
}

// YANGI: Delete tugmasi bosilganda filmni saqlanganlardan o'chirish
savelist.addEventListener("click", function (event) {
    if (event.target.matches("button")) {
        const deleteId = event.target.dataset.deleteBtn
        saved = saved.filter((movie) => String(movie.id) !== deleteId)
        rendersave(saved)
    }
})

rendersave(saved)
