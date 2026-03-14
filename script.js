// Smooth scrolling

document.querySelectorAll('a[href^="#"]').forEach(anchor => {

anchor.addEventListener("click", function(e){

e.preventDefault()

document.querySelector(this.getAttribute("href"))
.scrollIntoView({
behavior:"smooth"
})

})

})


// Navbar shadow on scroll

window.addEventListener("scroll", function(){

let nav = document.querySelector(".navbar")

nav.style.boxShadow = window.scrollY > 50 
? "0 4px 20px rgba(0,0,0,0.5)"
: "none"

})

