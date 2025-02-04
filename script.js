function loadHeader() {
    fetch('header.html')
        .then(response => response.text())
        .then(data => {
            document.getElementById('header-placeholder').innerHTML = data;
        });
}

document.addEventListener("DOMContentLoaded", function () {
    document.getElementById("year-placeholder").textContent = new Date().getFullYear();
});

window.onload = function() {
    loadHeader();
    loadFooter();
};
