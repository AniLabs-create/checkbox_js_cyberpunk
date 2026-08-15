const sub = document.getElementById("sub");

const htmlbtn = document.getElementById("htmlbtn");
const jsbtn = document.getElementById("jsbtn");
const cssbtn = document.getElementById("cssbtn");

const mysubmitbtn = document.getElementById("mysubmitbtn");

const subResult = document.getElementById("subResult");
const languageResult = document.getElementById("languageResult");


mysubmitbtn.onclick = function () {

    // Check enrollment
    if (sub.checked) {
        subResult.textContent = "✓ ENROLLMENT: CONFIRMED";
    }
    else {
        subResult.textContent = "✗ ENROLLMENT: NOT CONFIRMED";
    }


    // Check selected learning module
    if (htmlbtn.checked) {
        languageResult.textContent = "✓ MODULE: HTML // STRUCTURE";
    }
    else if (jsbtn.checked) {
        languageResult.textContent = "✓ MODULE: JAVASCRIPT // LOGIC";
    }
    else if (cssbtn.checked) {
        languageResult.textContent = "✓ MODULE: CSS // DESIGN";
    }
    else {
        languageResult.textContent = "✗ ERROR: NO LEARNING MODULE SELECTED";
    }

};