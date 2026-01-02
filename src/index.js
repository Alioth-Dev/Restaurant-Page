// importing css
import "./css/global.css";
import "./css/home.css";
import "./css/menu.css";
import "./css/about.css";

//importing modules
import { loadHome } from "./modules/home.js"
import { loadMenu } from "./modules/menu.js"
import { loadAbout } from "./modules/about.js"



console.log("Webpack is working")

const home = document.querySelector(".home")
const menu = document.querySelector(".menu")
const about = document.querySelector(".about")

const content = document.querySelector("#content")


home.addEventListener("click", loadHome)
menu.addEventListener("click", loadMenu)
about.addEventListener("click", loadAbout)


// function to empty content of page
function deleteContent() {
    content.innerHTML = ""
}

// loadHome()