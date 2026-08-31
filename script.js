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

function haptic(type = "light") {

    /*
        Web haptic feedback is mainly supported
        on Android browsers.

        If the browser does not support vibration,
        the card continues working normally.
    */

    if (
        typeof navigator === "undefined" ||
        typeof navigator.vibrate !== "function"
    ) {
        return;
    }

    try {

        switch (type) {

            /* ---------------------------------
               STRONG FLIP HAPTIC
               Short → pause → short
               --------------------------------- */

            case "flip":

                navigator.vibrate([
                    35,
                    20,
                    45
                ]);

                break;


            /* ---------------------------------
               STRONG BUTTON HAPTIC
               --------------------------------- */

            case "button":

                navigator.vibrate(55);

                break;


            /* ---------------------------------
               LIGHT CONTACT LINK HAPTIC
               --------------------------------- */

            case "link":

                navigator.vibrate(18);

                break;


            /* ---------------------------------
               STRONG SAVE CONTACT HAPTIC
               --------------------------------- */

            case "save":

                navigator.vibrate([
                    35,
                    25,
                    55
                ]);

                break;


            /* ---------------------------------
               DEFAULT
               --------------------------------- */

            default:

                navigator.vibrate(20);

                break;

        }

    } catch (error) {

        /*
            Ignore vibration errors so they
            never break the business card.
        */

    }

}


/* =========================
   CARD FLIP
========================= */

function flipCard() {

    businessCard.classList.toggle("flipped");

    const flipped =
        businessCard.classList.contains("flipped");


    /* Update flip instruction */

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
========================= */

/*
    pointerdown happens immediately when
    the finger touches the card.

    This gives instant haptic feedback.
*/

businessCard.addEventListener(
    "pointerdown",
    function (event) {

        /*
            Do not trigger the card flip haptic
            when touching a link or button.
        */

        if (
            event.target.closest("a") ||
            event.target.closest("button")
        ) {

            return;

        }


        /*
            Strong premium flip haptic.
        */

        haptic("flip");

    },
    {
        passive: true
    }
);


/* =========================
   CARD CLICK → FLIP
========================= */

businessCard.addEventListener(
    "click",
    function (event) {

        /*
            Contact links and buttons
            should NOT flip the card.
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
    "pointerdown",
    function () {

        /*
            Strong button haptic.
        */

        haptic("button");

    },
    {
        passive: true
    }
);


flipButton.addEventListener(
    "click",
    function (event) {

        event.stopPropagation();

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


            /*
                Haptic where supported.
            */

            haptic("button");


            /*
                Flip card.
            */

            flipCard();

        }

    }
);


/*
    Allow keyboard focus.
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

        link.addEventListener(
            "pointerdown",
            function () {

                /*
                    Light haptic for:
                    Call
                    WhatsApp
                    Email
                    Website
                    Location
                */

                haptic("link");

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

        /*
            Strong confirmation haptic.
        */

        haptic("save");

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
                Replace this with your actual
                professional email.
            */

            email:
                "YOUR_EMAIL_HERE",

            url:
                "https://dhruvvsharma001.github.io/biomass-website/"

        };


        /* =========================
           CREATE VCARD
        ========================= */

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


        /* =========================
           CREATE FILE
        ========================= */

        const blob =
            new Blob(
                [vCard],
                {
                    type:
                        "text/vcard;charset=utf-8"
                }
            );


        /* =========================
           CREATE TEMPORARY URL
        ========================= */

        const url =
            URL.createObjectURL(blob);


        /* =========================
           CREATE DOWNLOAD LINK
        ========================= */

        const link =
            document.createElement("a");


        link.href =
            url;


        link.download =
            "Dhruv-Sharma-ARVION.vcf";


        /* =========================
           DOWNLOAD
        ========================= */

        document.body.appendChild(link);

        link.click();

        document.body.removeChild(link);


        /* =========================
           CLEANUP
        ========================= */

        setTimeout(
            function () {

                URL.revokeObjectURL(url);

            },
            1000
        );

    }
);


/* =========================
   PREVENT TEXT SELECTION
   ON BUSINESS CARD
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
   DEVICE / HAPTIC STATUS
========================= */

console.log(
    "ARVION Digital Business Card loaded."
);


console.log(
    "Haptic API supported:",
    typeof navigator.vibrate === "function"
);
