const today = new Date().toISOString().split("T")[0];
document.getElementById("date").setAttribute("min", today);

document.getElementById("appointmentForm").addEventListener("submit", function(e) {
    e.preventDefault();

    let name = document.getElementById("name").value;
    let phone = document.getElementById("phone").value;
    let doctor = document.getElementById("doctor").value;
    let date = document.getElementById("date").value;

    if (date < today) {
        alert("Past dates are not allowed");
        return;
    }

    if (phone.length != 10) {
        alert("Invalid phone number");
        return;
    }

    database.ref("appointments").push({
        name, phone, doctor, date
    });

    alert("Appointment Booked!");
    document.getElementById("appointmentForm").reset();
});