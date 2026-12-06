
window.onscroll = function() {

    let nav = document.getElementById("navigation");

    if (window.scrollY > 50) {
        nav.classList.add("scrolled");
    }
    else {
        nav.classList.remove("scrolled");
    }

};
