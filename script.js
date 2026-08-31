const businessCard = document.getElementById("businessCard");

const flipButton = document.getElementById("flipButton");

const flipText = document.getElementById("flipText");

const saveContact = document.getElementById("saveContact");

/* =========================

   CARD FLIP

========================= */

function haptic(pattern = 15) {
    // Works on Android browsers that support the Vibration API.
    // Silently does nothing on browsers/devices that don't support it.
    if ("vibrate" in navigator) {
        navigator.vibrate(pattern);
    }
}


function flipCard() {

    businessCard.classList.toggle("flipped");

    const flipped =
        businessCard.classList.contains("flipped");

    flipText.textContent = flipped
        ? "TAP / CLICK CARD TO FLIP BACK"
        : "TAP / CLICK CARD TO FLIP";

    // Haptic feedback for both flip directions
    haptic(22);
}

businessCard.addEventListener("click", function (event) {

    if (
        event.target.closest("a") ||
        event.target.closest("button")
    ) {
        return;
    }

    flipCard();

});
flipButton.addEventListener("click", function (event) {

    event.stopPropagation();

    flipCard();

});

/* =========================

   KEYBOARD ACCESSIBILITY

========================= */

businessCard.addEventListener("keydown", function (event) {

    if (

        event.key === "Enter" ||

        event.key === " "

    ) {

        event.preventDefault();

        flipCard();

    }

});

businessCard.setAttribute("tabindex", "0");

/* =========================

   SAVE CONTACT

========================= */

saveContact.addEventListener("click", function () {

    const contact = {

        name: "Dhruv Sharma",

        organization: "ARVION Energy",

        title: "Founder · Biomass Fuel Supply",

        telephone: "+917082648186",

        email: "YOUR_EMAIL_HERE",

        url:

            "https://dhruvvsharma001.github.io/biomass-website/"

    };

    /*

        If the browser supports the Contact Picker API,

        open the native contact saving interface.

    */

    if (

        "contacts" in navigator &&

        "ContactsManager" in window

    ) {

        alert(

            "Your device may support direct contact saving. " +

            "Please use the contact picker if it appears."

        );

        return;

    }

    /*

        Universal fallback:

        generate a .vcf contact file.

    */

    const vCard = [

        "BEGIN:VCARD",

        "VERSION:3.0",

        "FN:Dhruv Sharma",

        "ORG:ARVION Energy",

        "TITLE:Founder · Biomass Fuel Supply",

        "TEL;TYPE=CELL:+917082648186",

        "EMAIL:YOUR_EMAIL_HERE",

        "URL:https://dhruvvsharma001.github.io/biomass-website/",

        "NOTE:Industrial Biomass Fuel Supply — Pellets, Briquettes & Bulk Supply",

        "END:VCARD"

    ].join("\r\n");

    const blob = new Blob(

        [vCard],

        {

            type: "text/vcard;charset=utf-8"

        }

    );

    const url =

        URL.createObjectURL(blob);

    const link =

        document.createElement("a");

    link.href = url;

    link.download =

        "Dhruv-Sharma-ARVION.vcf";

    document.body.appendChild(link);

    link.click();

    document.body.removeChild(link);

    URL.revokeObjectURL(url);

});

/* =========================

   PREVENT DOUBLE TAP ZOOM

========================= */

let lastTouchEnd = 0;

document.addEventListener(

    "touchend",

    function (event) {

        const now =

            Date.now();

        if (

            now - lastTouchEnd <= 300

        ) {

            event.preventDefault();

        }

        lastTouchEnd = now;

    },

    false

);



/* =========================
   HAPTIC FEEDBACK — LINKS
========================= */

const contactLinks =
    document.querySelectorAll(".contact-row");

contactLinks.forEach(function (link) {

    link.addEventListener(
        "pointerdown",
        function () {

            haptic(10);

        },
        {
            passive: true
        }
    );

});


/* Haptic feedback for Save Contact */

saveContact.addEventListener(
    "pointerdown",
    function () {

        haptic(18);

    },
    {
        passive: true
    }
);
