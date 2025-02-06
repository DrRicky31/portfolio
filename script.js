function loadHeader() {
    fetch('header.html')
        .then(response => response.text())
        .then(data => {
            document.getElementById('header-placeholder').innerHTML = data;
        });
}

document.addEventListener("DOMContentLoaded", function () {
    function loadTextFromJSON(jsonFile, selectorAttribute) {
        fetch(jsonFile)
            .then(response => response.json())
            .then(data => {
                document.querySelectorAll(`[${selectorAttribute}]`).forEach(element => {
                    const jsonPath = element.getAttribute(selectorAttribute);
                    const value = jsonPath.split('.').reduce((obj, key) => obj && obj[key], data);
                    if (value) {
                        element.innerHTML = value;
                    }
                });
            })
            .catch(error => console.error("Errore nel caricamento del JSON:", error));
    }

    loadTextFromJSON("text.json", "data-json");

    // Adatta altezza iframe per 16:9
    function adjustIframeHeight() {
        let iframe = document.getElementById("pdf-frame");
        if (iframe) {
            iframe.style.height = (iframe.offsetWidth * 12 / 16) + "px";
        }
    }

    adjustIframeHeight();
    window.onresize = adjustIframeHeight;
});

document.addEventListener("DOMContentLoaded", function () {
    document.getElementById("year-placeholder").textContent = new Date().getFullYear();
});

window.onload = function() {
    loadHeader();
};
