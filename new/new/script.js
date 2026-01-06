var icon = document.querySelector(".toggle i ");
        var submenu = document.getElementById("nav");

        icon.onclick = function() {
            submenu.classList.toggle("kingsley");
            icon.classList.replace("fa-bars","fa-close");
        }




         // onload function
function preload(){

    var preloader=document.getElementById("preloader");
    preloader.style.display ="none";
}
    // onscroll function

    var icon = document.querySelector(".icon");

    window.addEventListener("scroll",() => {
        if(window.pageYOffset > 400){
            icon.classList.add("topbackground");
            backt.style.display ="block"
        }else {
            icon.classList.remove("topbackground");
            backt.style.display ="none"
        }
    })