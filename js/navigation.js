// run script once DOM content is loaded
document.addEventListener('DOMContentLoaded', function() {

    // get filename of current page
    let fileName = location.href.split("/").slice(-1);
    successOrPrimary(fileName);

    // changing the variable used to alter the button type in the html, resulting in a change of colour from blue (primary)
    // to green (success) - current page's button colour should be green
    function successOrPrimary(fileName) {
        let home = "primary";
        let about = "primary";
        let calculator = "primary";
        let references = "primary";

        if (fileName == "index.html") {
            home = "success";
            injectHTML(home, about, calculator, references);
        } else if (fileName == "about.html") {
            about = "success";
            injectHTML(home, about, calculator, references);
        } else if (fileName == "calculator.html") {
            calculator = "success";
            injectHTML(home, about, calculator, references);
        } else if (fileName == "references.html") {
            references = "success";
            injectHTML(home, about, calculator, references);
        }
    }


    function injectHTML(home, about, calculator, references) {
        // detect screen size to choose between screen-width buttons for mobile devices and a
        // row of buttons for desktop browsers
        buttonClass = 'class="d-grid gap-2"';
        buttonAttribute = '';
        if (window.innerWidth <= 725) {
            buttonAttribute = buttonClass;
        } else {
            buttonAttribute = '';
        }
        document.querySelector('#navigation').innerHTML = `

        <div ${buttonAttribute}>
            <a href="index.html" style="text-decoration:none;" type="button" class="btn btn-${home}">Home</a>
            <a href="about.html" style="text-decoration:none;" type="button" class="btn btn-${about}">What is Numerology?</a>
            <a href="calculator.html" style="text-decoration:none;" type="button" class="btn btn-${calculator}">Pythagorean Numerology Calculator</a>
            <a href="references.html" style="text-decoration:none;" type="button" class="btn btn-${references}">References</a>

        </div>
        `;
    }
});
