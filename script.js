/* =========================================
   ARVION ENERGY — DIGITAL BUSINESS CARD
========================================= */

// Replace this with your business email later

const businessEmail = "YOUR_EMAIL_HERE";

const website =
    "https://dhruvvsharma001.github.io/ARVION-ENERGY/";

const phoneNumber = "+917082648186";

const whatsappNumber = "917082648186";

const byId = id => document.getElementById(id);


/* =========================================
   EMAIL CONFIGURATION
========================================= */

const email =
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(businessEmail)
        ? businessEmail
        : "";

if (email) {

    const link = byId("email");

    link.href = "mailto:" + email;

    link.querySelector("strong").textContent = email;

    link.hidden = false;
}


/* =========================================
   WEBSITE CONFIGURATION
========================================= */

byId("site").href = website;


/* =========================================
   CONTACT INFORMATION
========================================= */

const details = [

    "Dhruv Sharma",
    "Founder, ARVION ENERGY",
    "+91 70826 48186",
    email,
    "Rewari, Haryana, India",
    website

].filter(Boolean).join("\n");


/* =========================================
   VCARD CONFIGURATION
========================================= */

const contact = [

    "BEGIN:VCARD",
    "VERSION:3.0",
    "N:Sharma;Dhruv;;;",
    "FN:Dhruv Sharma",
    "ORG:ARVION ENERGY",
    "TITLE:Founder",
    "TEL;TYPE=CELL,WORK:" + phoneNumber,

    email && "EMAIL;TYPE=WORK:" + email,

    "ADR;TYPE=WORK:;;;Rewari;Haryana;;India",
    "URL:" + website,
    "END:VCARD"

].filter(Boolean).join("\r\n") + "\r\n";


/* =========================================
   HAPTIC FEEDBACK / VIBRATION
========================================= */

function haptic(type = "light") {

    if (
        typeof navigator === "undefined" ||
        typeof navigator.vibrate !== "function"
    ) {
        return;
    }

    try {

        switch (type) {

            // Strong double vibration

            case "flip":

                navigator.vibrate([35, 20, 45]);

                break;


            // Button vibration

            case "button":

                navigator.vibrate(55);

                break;


            // Light contact vibration

            case "link":

                navigator.vibrate(18);

                break;


            // Strong save contact vibration

            case "save":

                navigator.vibrate([35, 25, 55]);

                break;


            default:

                navigator.vibrate(20);
        }

    } catch (error) {

        console.log("Vibration unavailable");

    }
}


/* =========================================
   CARD FLIP ANIMATION
========================================= */

const card = byId("card");

function flip(keyboard = false) {

    haptic("flip");

    const back =
        card.classList.toggle("turned");

    document.querySelector(".front").inert = back;

    document.querySelector(".back").inert = !back;

    if (keyboard) {

        byId(back ? "hide" : "show").focus({

            preventScroll: true

        });
    }
}


/* =========================================
   CLICK / TOUCH CARD TO FLIP
========================================= */

card.onclick = function (event) {

    // Prevent flipping when clicking contact links

    if (event.target.closest("a")) {
        return;
    }

    // Prevent flipping while selecting text

    if (window.getSelection()?.toString()) {
        return;
    }

    flip(event.detail === 0);

};


/* =========================================
   KEYBOARD SUPPORT
========================================= */

document.addEventListener("keydown", function (event) {

    if (

        event.key === "Escape" &&
        card.classList.contains("turned")

    ) {

        flip(true);

    }

});


/* =========================================
   BUTTON AND CONTACT VIBRATION
========================================= */

document.addEventListener(

    "click",

    function (event) {

        if (!event.isTrusted) {
            return;
        }

        if (event.target.closest("#save")) {

            haptic("save");

        }

        else if (event.target.closest("#share")) {

            haptic("button");

        }

        else if (event.target.closest("a")) {

            haptic("link");

        }

    },

    true

);


/* =========================================
   WHATSAPP LOGO FIX
========================================= */

function whatsappLogo(size, color) {

    const ns = "http://www.w3.org/2000/svg";

    const svg = document.createElementNS(ns, "svg");

    svg.setAttribute("viewBox", "0 0 24 24");

    svg.setAttribute("aria-hidden", "true");

    svg.setAttribute("focusable", "false");

    svg.style.cssText = `
        width: ${size}px;
        height: ${size}px;
        min-width: ${size}px;
        min-height: ${size}px;
        display: block;
        flex-shrink: 0;
        pointer-events: none;
        stroke: none;
        fill: ${color};
    `;

    const path = document.createElementNS(ns, "path");

    path.setAttribute("fill-rule", "evenodd");

    path.setAttribute("fill", color);

    path.setAttribute("stroke", "none");

    path.setAttribute("d", `

        M12.1 1
        a10.95 10.95 0 0 0-9.53 16.33
        L1 23l5.82-1.52
        A10.95 10.95 0 1 0 12.1 1Z

        M12.1 2.85
        a9.1 9.1 0 1 1-4.64 16.93
        l-.33-.2-3.45.9.92-3.36-.22-.35
        A9.1 9.1 0 0 1 12.1 2.85Z

        M8.67 7.03
        c-.28 0-.62.1-.9.42
        -.36.39-1.08 1.08-1.08 2.49
        0 1.46 1.08 2.86 1.24 3.06
        .15.2 2.08 3.16 5.04 4.33
        2.45.96 2.98.72 3.5.67
        .58-.06 1.8-.74 2.05-1.45
        .25-.7.25-1.31.17-1.44
        -.07-.12-.27-.18-.58-.35

        l-2.11-1.02

        c-.29-.11-.49-.18-.7.13

        l-.98 1.22

        c-.18.2-.36.23-.66.08
        a8.28 8.28 0 0 1-3.64-3.18

        c-.19-.3-.02-.46.14-.62
        .36-.37.59-.7.77-1.04
        .1-.2.05-.37-.02-.52

        l-.98-2.35

        c-.17-.43-.37-.43-.63-.43Z

    `);

    svg.appendChild(path);

    return svg;
}


/* =========================================
   FRONT WHATSAPP BUTTON
========================================= */

const whatsappButton =
    document.querySelector('.actions a[href*="wa.me"]');

if (whatsappButton) {

    whatsappButton.href =
        "https://wa.me/" + whatsappNumber;

    // Remove old incorrect logo

    whatsappButton.querySelectorAll("svg").forEach(
        svg => svg.remove()
    );

    // Add corrected green WhatsApp logo

    whatsappButton.prepend(

        whatsappLogo(24, "#25D366")

    );

    whatsappButton.style.display = "flex";

    whatsappButton.style.alignItems = "center";

    whatsappButton.style.justifyContent = "center";

    whatsappButton.style.gap = "10px";

}


/* =========================================
   BACK WHATSAPP BUTTON
========================================= */

const whatsappBack = byId("chat");

if (whatsappBack) {

    whatsappBack.href =
        "https://wa.me/" + whatsappNumber;

    const whatsappLabel =
        whatsappBack.querySelector("span");

    if (whatsappLabel) {

        whatsappLabel.querySelectorAll("svg").forEach(
            svg => svg.remove()
        );

        whatsappLabel.style.display = "flex";

        whatsappLabel.style.alignItems = "center";

        whatsappLabel.style.gap = "6px";

        whatsappLabel.prepend(

            whatsappLogo(18, "#087B45")

        );
    }
}


/* =========================================
   SAVE CONTACT
========================================= */

byId("save").onclick = function () {

    const blob = new Blob(

        [contact],

        {
            type: "text/vcard;charset=utf-8"
        }

    );

    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");

    link.href = url;

    link.download = "Dhruv-Sharma-ARVION.vcf";

    document.body.appendChild(link);

    link.click();

    link.remove();

    setTimeout(function () {

        URL.revokeObjectURL(url);

    }, 30000);

    byId("notice").textContent =
        "Open the .vcf file to save Dhruv Sharma's contact.";

};


/* =========================================
   SHARE DIGITAL BUSINESS CARD
========================================= */

byId("share").onclick = async function () {

    byId("copy").hidden = true;

    byId("notice").textContent = "";

    if (navigator.share) {

        try {

            await navigator.share({

                title: "Dhruv Sharma | ARVION ENERGY",

                text: details

            });

            return;

        } catch (error) {

            if (error.name === "AbortError") {

                return;

            }
        }
    }


    /* Clipboard fallback */

    try {

        await navigator.clipboard.writeText(details);

        byId("notice").textContent =
            "Contact details copied successfully.";

    } catch (error) {

        byId("copy").value = details;

        byId("copy").hidden = false;

        byId("copy").select();

        byId("notice").textContent =
            "Copy these contact details to share.";

    }

};


/* =========================================
   PREMIUM BACKGROUND LINE DESIGN
========================================= */

const lines = document.querySelector(".lines");

if (lines) {

    for (let i = 0; i < 40; i++) {

        const path = document.createElementNS(

            "http://www.w3.org/2000/svg",

            "path"

        );

        path.setAttribute(

            "d",

            "M-50 " + (180 + i * 10) +

            " C260 " + (210 + i * 18) +

            " 40 " + (730 + i * 8) +

            " 720 " + (840 + i * 5) +

            " S1220 " + (90 + i * 17) +

            " 1550 " + (60 + i * 8)

        );

        lines.appendChild(path);

    }
}


/* =========================================
   SYSTEM STATUS
========================================= */

console.log("ARVION ENERGY Digital Card Loaded");

console.log(

    "Vibration supported:",

    typeof navigator.vibrate === "function"

);

console.log("WhatsApp logo initialized");

console.log("Website:", website);
