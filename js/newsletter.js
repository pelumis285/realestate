/*----------------------------------
//---- NEWSLETTER SUBSCRIPTION ----//
-----------------------------------*/
(function () {
    "use strict";

    function getSubject(form) {
        return form.getAttribute("data-subject") || "Newsletter signup from Surft Hommies";
    }

    function getRecipient(form) {
        var value = form.getAttribute("data-recipient") || form.getAttribute("action") || "Pelumis285@gmail.com";
        return value.replace(/^mailto:/i, "").trim();
    }

    function showMessage(form, message) {
        var success = form.querySelector(".subscription-success");
        if (success) {
            success.textContent = message;
            success.style.display = "block";
        }
    }

    document.addEventListener("DOMContentLoaded", function () {
        Array.prototype.forEach.call(document.querySelectorAll("form.mailchimp"), function (form) {
            form.addEventListener("submit", function (event) {
                event.preventDefault();

                var emailInput = form.querySelector('input[name="EMAIL"]');
                if (!emailInput || !emailInput.reportValidity()) return;

                var recipient = getRecipient(form);
                var subject = getSubject(form);
                var body = "Newsletter signup request\n\nEmail: " + emailInput.value.trim();

                window.location.href = "mailto:" + recipient +
                    "?subject=" + encodeURIComponent(subject) +
                    "&body=" + encodeURIComponent(body);

                showMessage(form, "Your email app is opening so you can send the signup request.");
                form.reset();
            });
        });
    });
}());
