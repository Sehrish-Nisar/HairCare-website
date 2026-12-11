function validation() {

    const username = document.getElementById("username");
    const password = document.getElementById("password");

    const nameerror = document.getElementById("nameerror");
    const passworderror = document.getElementById("passworderror");

    nameerror.innerHTML = "";
    passworderror.innerHTML = "";

    if (username.value == "") {
        nameerror.innerHTML = "username is required";
        return false;
    }

    if (password.value == "") {
        passworderror.innerHTML = "Password is required";
        return false;
    }

    if (password.value.length < 8) {
        passworderror.innerHTML = "Password must be at least 8 characters";
        return false;
    }

    alert("Login Successfully!");
    return true;
}