// Display show menu

const showMenu = document.getElementById("showMenu"); 
const menu = document.getElementById("menu");

showMenu.addEventListener("click",() => {
    menu.id === "menu" ? menu.id = "menu--active" : menu.id = "menu";
})

// Exit Sale

const exitSale = document.getElementById("exitSale");
const displaySale = document.getElementById("notifiSale");
exitSale.addEventListener("click", () => {
    displaySale.style.opacity = "0";
})

// Swipper Library
new Swiper(".mySwiper", {
      slidesPerView: 4,
      spaceBetween: 5,
      freeMode: true,
      loop: true,
});

new Swiper(".mySwiperCustomer", {
      slidesPerView: 3,
      spaceBetween: 20,
      freeMode: true,
      loop: true,
      autoplay: {
        delay: 2500,
        disableInteraction: false,
      },
      navigation: {
        nextEl: ".swiper-next",
        prevEl: ".swiper-prev"
      },
});