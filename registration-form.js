function validateForm() {

    var firstname = document.getElementById("fname").value;
    var lastname = document.getElementById("lname").value;
    var fathername = document.getElementById("father").value;
    var mothername = document.getElementById("mother").value;
    var gender = document.querySelector('input[name="gender"]:checked');
    var dob = document.getElementById("dob").value;
    var email = document.getElementById("email").value;

    if (firstname === "" || lastname === "" || fathername === "" || mothername === "" || !gender || dob === "" || email === "") {
        alert("Please fill in all required fields.");
        // return false;
    }

    var emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email)) {
        alert("Please enter a valid email address.");
    }

    alert("Form submitted successfully!");
}