const themeToggle = document.getElementById("theme-toggle");
const themeStyle = document.getElementById("style.css");

const themeIcon = themeToggle.querySelector("i");

themeToggle.addEventListener("click", function () {

    if (themeStyle.getAttribute("href") === "css/style.css") {

        themeStyle.setAttribute("href", "css/backup.css");
        themeIcon.classList.replace("fa-moon", "fa-sun");
        localStorage.setItem("selectedTheme", "purple");

    } else {

        themeStyle.setAttribute("href", "css/style.css");
        themeIcon.classList.replace("fa-sun", "fa-moon");
        localStorage.setItem("selectedTheme", "navy");

    }

});

const savedTheme = localStorage.getItem("selectedTheme");

if (savedTheme === "purple") {
    themeStyle.setAttribute("href", "css/backup.css");
    themeIcon.classList.replace("fa-moon", "fa-sun");
}