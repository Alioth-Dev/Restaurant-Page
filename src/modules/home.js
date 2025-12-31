// home page module

import yokoImage from "../assets/home.png";

const image = document.createElement("img")
image.src = yokoImage

function loadHome() {
    content.innerHTML = `<div class="container">
        <div class="hero">
          <div class="welcome">
            <h2>Welcome to Yoko's Restaurant</h2>
            <p>
              Where every dish tells a story, and every guest feels like family.
            </p>
            <p>
              Step into a world of bold flavors, time-honored recipes, and
              heartfelt hospitality. Whether you're joining us for a quiet
              dinner, a joyful celebration, or a comforting bowl of ramen on a
              rainy evening—we’re honored to share our table with you.
            </p>
            <p>
              Thank you for being here. Your journey into the soul of Japanese cuisine begins now.
            </p>
          </div>
          <div class="poster">
            
          </div>
        </div>
      </div>`

      const poster = document.querySelector(".poster")
      poster.appendChild(image)
}

export { loadHome }