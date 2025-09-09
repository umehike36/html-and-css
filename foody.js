const mobileMenu = document.querySelector("#mobile-menu");
console.log(mobileMenu)

const nevbar = document.querySelector(".navbar__menu")
console.log(nevbar)

mobileMenu.addEventListener("click", function() {
	console.log("hello")
	mobileMenu.classList.toggle("is-active")
	nevbar.classList.toggle("active")
})

