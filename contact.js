function validation() {
    const name = document.getElementById("name");
    const email = document.getElementById("email");
    const message = document.getElementById("message");

    const nameerror = document.getElementById("nameError");
    const emailerror = document.getElementById("emailerror");
    const messageerror = document.getElementById("messageerror")

    nameerror.innerHTML = "";
    emailerror.innerHTML = "";
    messageerror.innerHTML = "";

     let isValid = true;


    if (name.value.length < 7) {
        nameerror.innerHTML = "Please enter at least 7 characters.";
        return false;
    }

    if (email.value == "") {
        emailerror.innerHTML = "Please enter your email.";
        return false;
    }

    if (!email.value.includes("@")) {
        emailerror.innerHTML = "Please enter a valid email.";
        return false;
    }

    if (message.value.length < 20) {
        messageerror.innerHTML = "Please enter at least 20 characters in the message.";
        return false;
    }

    alert("Form submitted successfully!");
    return true;
}