const themeButton = document.getElementById("theme-toggle");
console.log('file added')

// Check saved theme
if(localStorage.getItem("theme") === "dark"){
    document.body.classList.add("dark-mode");
    themeButton.textContent = "☀️";
}

// Toggle theme
themeButton.addEventListener("click", function(){

    document.body.classList.toggle("dark-mode");

    if(document.body.classList.contains("dark-mode")){

        themeButton.textContent = "☀️";

        // localStorage.setItem("theme","dark");

    }
    else{

        themeButton.textContent = "🌙";

        // localStorage.setItem("theme","light");

    }

});