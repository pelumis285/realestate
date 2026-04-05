(function () {
    "use strict";

    function getRecipient(form, fallback) {
        var value = form.getAttribute("data-recipient") || form.getAttribute("action") || fallback || "";
        return value.replace(/^mailto:/i, "").trim();
    }

    function openMailClient(recipient, subject, lines) {
        if (!recipient) return false;

        var url = "mailto:" + recipient +
            "?subject=" + encodeURIComponent(subject) +
            "&body=" + encodeURIComponent(lines.join("\n"));

        window.location.href = url;
        return true;
    }

    function setFormNotice(form, message, selector) {
        var target = selector ? form.querySelector(selector) || document.querySelector(selector) : null;

        if (target) {
            target.style.display = "block";
            if (target.querySelector("p")) {
                target.querySelector("p").textContent = message;
            } else {
                target.textContent = message;
            }
            return;
        }

        var notice = form.querySelector(".static-form-notice");
        if (!notice) {
            notice = document.createElement("p");
            notice.className = "static-form-notice mt-3";
            form.appendChild(notice);
        }

        notice.textContent = message;
    }

    function serializeFields(form) {
        var fields = [];

        Array.prototype.forEach.call(form.elements, function (field) {
            if (!field.name || field.disabled) return;
            if ((field.type === "checkbox" || field.type === "radio") && !field.checked) return;
            if (field.type === "submit" || field.type === "button") return;

            var value = (field.value || "").trim();
            if (!value) return;

            var label = field.getAttribute("data-label") || field.getAttribute("placeholder") || field.name;
            fields.push(label + ": " + value);
        });

        return fields;
    }

    function wireForm(form, options) {
        if (!form) return;

        form.addEventListener("submit", function (event) {
            event.preventDefault();

            if (!form.reportValidity()) return;

            var recipient = getRecipient(form, options.fallbackRecipient);
            var subject = form.getAttribute("data-subject") || options.subject;
            var lines = options.header ? [options.header, ""] : [];
            lines = lines.concat(serializeFields(form));

            if (!openMailClient(recipient, subject, lines)) {
                setFormNotice(form, "We could not find an email address for this form.", options.errorSelector);
                return;
            }

            if (options.successMessage) {
                setFormNotice(form, options.successMessage, options.successSelector);
            }

            form.reset();
        });
    }

    document.addEventListener("DOMContentLoaded", function () {
        wireForm(document.getElementById("contactform"), {
            fallbackRecipient: "Pelumis285@gmail.com",
            subject: "Website contact from Surft Hommies",
            header: "New message from the contact page",
            successMessage: "Your email app is opening so you can send this message.",
            successSelector: "#success",
            errorSelector: "#error"
        });

        Array.prototype.forEach.call(document.querySelectorAll('form[name="contact_form"]'), function (form) {
            wireForm(form, {
                fallbackRecipient: "Pelumis285@gmail.com",
                subject: "Property inquiry from Surft Hommies",
                header: "New property inquiry",
                successMessage: "Your email app is opening so you can send this inquiry."
            });
        });
    });
}());
