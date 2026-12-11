function validation() {
const name = document.getElementById("name");
const email = document.getElementById("email");
const password = document.getElementById("password");

const nameerror = document.getElementById("nameerror");
const emailerror = document.getElementById("emailerror");
const passworderror = document.getElementById("passworderror");

nameerror.innerHTML = "";
emailerror.innerHTML = "";
password.innerHTML = "";

let isValid = true;

if(name.value == ""){
    nameerror.innerHTML = "name is required";
    return false;
}
if(email.value == ""){
    emailerror.innerHTML = "email is required";
    return false;
}
if (password.value === "") {
    passworderror.innerHTML = "Password is required";
    return false;
}
if (password.value.length < 8) {
    passworderror.innerHTML = "Password must be at least 8 characters";
    return false;
}
alert("Form submitted successfully!");
    return true;

}