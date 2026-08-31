/* =========================================================
   ARVION DIGITAL BUSINESS CARD
   COMPLETE JAVASCRIPT
========================================================= */


/* =========================
   GET ELEMENTS
========================= */

const businessCard = document.getElementById("businessCard");
const flipButton = document.getElementById("flipButton");
const flipText = document.getElementById("flipText");
const saveContact = document.getElementById("saveContact");


/* =========================
   HAPTIC FEEDBACK
========================= */

function haptic(duration = 20) {

    /*
        navigator.vibrate() is supported mainly
        on Android browsers.

        On devices/browsers that don't support it,
        nothing happens and the card continues
        working normally.
    */

    if (
        typeof navigator !== "undefined" &&
        typeof navigator.vibrate === "function"
    ) {

        try {

            // Stop any previous vibration
            navigator.vibrate(0);

            // Start new short vibration
            navigator.vibrate(duration);

        } catch (error) {

            // Ignore unsupported vibration errors

        }

    }

}


/* =========================
   CARD FLIP
========================= */

function flipCard() {

    businessCard.classList.toggle("flipped");

    const flipped =
        businessCard.classList.contains("flipped");


    /* Change flip instruction */

    if (flipped) {

        flipText.textContent =
            "TAP / CLICK CARD TO FLIP BACK";

    } else {

        flipText.textContent =
            "TAP / CLICK CARD TO FLIP";

    }

}


/* =========================
   CARD TOUCH
   HAPTIC + FLIP
========================= */

/*
    pointerdown happens immediately when
    the finger touches the card.

    This is where we trigger haptic feedback.
*/

businessCard.addEventListener(
    "pointerdown",
    function (event) {

        /*
            Do NOT trigger card haptic when
            touching a link or button.
        */

        if (
            event.target.closest("a") ||
            event.target.closest("button")
        ) {

            return;

        }


        /* Short haptic when touching card */

        haptic(20);

    },
    {
        passive: true
    }
);


/*
    Click performs the actual flip.
*/

businessCard.addEventListener(
    "click",
    function (event) {

        /*
            Don't flip when clicking
            contact links or buttons.
        */

        if (
            event.target.closest("a") ||
            event.target.closest("button")
        ) {

            return;

        }


        flipCard();

    }
);


/* =========================
   FLIP BUTTON
========================= */

flipButton.addEventListener(
    "click",
    function (event) {

        event.stopPropagation();


        /* Haptic for flip button */

        haptic(20);


        /* Flip card */

        flipCard();

    }
);


/* =========================
   KEYBOARD ACCESSIBILITY
========================= */

businessCard.addEventListener(
    "keydown",
    function (event) {

        if (
            event.key === "Enter" ||
            event.key === " "
        ) {

            event.preventDefault();


            /* Haptic */

            haptic(20);


            /* Flip */

            flipCard();

        }

    }
);


/*
    Make card keyboard accessible.
*/

businessCard.setAttribute(
    "tabindex",
    "0"
);


/* =========================
   CONTACT LINK HAPTICS
========================= */

const contactLinks =
    document.querySelectorAll(".contact-row");


contactLinks.forEach(
    function (link) {

        /*
            pointerdown happens immediately
            when the user touches the link.
        */

        link.addEventListener(
            "pointerdown",
            function () {

                haptic(10);

            },
            {
                passive: true
            }
        );

    }
);


/* =========================
   SAVE CONTACT HAPTIC
========================= */

saveContact.addEventListener(
    "pointerdown",
    function () {

        haptic(18);

    },
    {
        passive: true
    }
);


/* =========================
   SAVE CONTACT
========================= */

saveContact.addEventListener(
    "click",
    function () {

        /*
            Contact information
        */

        const contact = {

            name:
                "Dhruv Sharma",

            organization:
                "ARVION Energy",

            title:
                "Founder · Biomass Fuel Supply",

            telephone:
                "+917082648186",

            /*
                IMPORTANT:
                Replace this with your real email.
            */

            email:
                "YOUR_EMAIL_HERE",

            url:
                "https://dhruvvsharma001.github.io/biomass-website/"

        };


        /*
            Create vCard.
        */

        const vCard = [

            "BEGIN:VCARD",

            "VERSION:3.0",

            "FN:" +
                contact.name,

            "ORG:" +
                contact.organization,

            "TITLE:" +
                contact.title,

            "TEL;TYPE=CELL:" +
                contact.telephone,

            "EMAIL:" +
                contact.email,

            "URL:" +
                contact.url,

            "NOTE:Industrial Biomass Fuel Supply — Pellets, Briquettes & Bulk Supply",

            "END:VCARD"

        ].join("\r\n");


        /*
            Convert vCard to file.
        */

        const blob =
            new Blob(
                [vCard],
                {
                    type:
                        "text/vcard;charset=utf-8"
                }
            );


        /*
            Create temporary URL.
        */

        const url =
            URL.createObjectURL(blob);


        /*
            Create download link.
        */

        const link =
            document.createElement("a");


        link.href =
            url;


        link.download =
            "Dhruv-Sharma-ARVION.vcf";


        /*
            Trigger download.
        */

        document.body.appendChild(link);

        link.click();

        document.body.removeChild(link);


        /*
            Clean up temporary URL.
        */

        setTimeout(
            function () {

                URL.revokeObjectURL(url);

            },
            1000
        );

    }
);


/* =========================
   PREVENT BLUE TAP HIGHLIGHT
   (BACKUP JS PROTECTION)
========================= */

document.addEventListener(
    "selectstart",
    function (event) {

        if (
            event.target.closest(".business-card")
        ) {

            event.preventDefault();

        }

    }
);


/* =========================
   READY
========================= */

console.log(
    "ARVION Digital Business Card loaded."
);


console.log(
    "Haptic API supported:",
    typeof navigator.vibrate === "function"
);
