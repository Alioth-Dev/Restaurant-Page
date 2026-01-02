// menu page module

//importing images
import sushi from "../assets/sushi.jpg"
import ramen from "../assets/Ramen.jpg"
import tempuraplatter from "../assets/tempura-platter.jpg"
import yakitori from "../assets/yakitori.jpg"
import okonomiyaki from "../assets/Okonomiyaki.jpg"
import matcha from "../assets/Matcha-Soft-Serve-Ice-Cream.jpg"

function loadMenu() {
    content.innerHTML = ""

    const menuTitle = document.createElement("div")
    menuTitle.classList.add("menu-title")

    const menuTag = document.createElement("div")
    menuTag.classList.add("menu-tag")
    menuTag.innerHTML = `<h2 class="menu-tag">- : Yoko's Special Handmade : -</h2>`

    menuTitle.appendChild(menuTag)
    content.appendChild(menuTitle)

    const menuContainer = document.createElement("div")
    menuContainer.classList.add("menu-container")

    const items = [
        {
            name: "Sushi",
            image: sushi,
            price: "18$",
            description:
                "Fresh slices of raw fish (like tuna, salmon, and sea bream) served over seasoned rice",
        },
        {
            name: "Ramen (Shoyu)",
            image: ramen,
            price: "13$",
            description:
                "Classic soy sauce–based broth with curly noodles, chashu pork, menma, and a soft-boiled egg",
        },
        {
            name: "Tempura Platter",
            image: tempuraplatter,
            price: "16$",
            description:
                "Lightly battered and deep-fried shrimp and seasonal vegetables, served with dipping tentsuyu",
        },
        {
            name: "Yakitori",
            image: yakitori,
            price: "12$",
            description:
                "Grilled chicken skewers (thigh, skin, meatballs) seasoned with tare or salt perfect with beer or sake.",
        },
        {
            name: "Okonomiyaki",
            image: okonomiyaki,
            price: "11$",
            description:
                "Savory Japanese pancake packed with cabbage, pork, seafood, & topped with mayo, okonomiyaki",
        },
        {
            name: "Matcha Soft Serve Ice Cream",
            image: matcha,
            price: "6$",
            description:
                "Creamy soft-serve ice cream infused with high-quality matcha bitter, sweet",
        },
    ];

    for(let i = 0; i < items.length; i++) {
        const item = document.createElement("div")
        item.classList.add("item")

        const itemData = items[i]

        const itemImage = document.createElement("div")
        itemImage.classList.add("item-image")
        const img = document.createElement("img")
        img.src = itemData.image
        itemImage.appendChild(img)
        item.appendChild(itemImage)

        const itemInfo = document.createElement("div")
        itemInfo.classList.add("item-info")
        itemInfo.innerHTML = ` <h2>${itemData.name}</h2>
            <p class="price">${itemData.price}</p>
            <p> ${itemData.description} </p>`

        item.appendChild(itemInfo)

        menuContainer.appendChild(item)
         content.appendChild(menuContainer)


    }



}

export { loadMenu };
