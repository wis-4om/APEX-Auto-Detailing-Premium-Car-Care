const bookingForm = document.getElementById("booking-form");

bookingForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const name = document.getElementById("customer-name").value;
    const phone = document.getElementById("customer-phone").value;
    const vehicle = document.getElementById("vehicle").value;
    const service = document.getElementById("service").value;
    const date = document.getElementById("booking-date").value;

    const message = `Hello APEX Auto Detailing!

I would like to request a booking.

Name: ${name}
Phone: ${phone}
Vehicle: ${vehicle}
Service: ${service}
Preferred Date: ${date}`;

    const whatsappNumber = "2348000000000";

    const whatsappURL = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;

    window.open(whatsappURL, "_blank");
});