import * as cookiesLib from './cookiesLibrary.js'
cookiesLib.setCookie("thomas-maged", "1234")
cookiesLib.setCookie("thomas", "555")




document.getElementById("signUpbtn").addEventListener('click', signUp);

function signUp() {
    let username = document.getElementById("username").value.trim()
    let pass = document.getElementById("Password").value.trim()

    if (username === "" || pass === "") {
        alert("You must enter username and password")
    } else {
        if (cookiesLib.cookiesCheck(username)) {
            alert("This username is unavailable")
        } else {
            if (!checkUserName(username)) {
                alert("Username must contain at least three characters or _")
            } else if (!checkpass(pass)) {
                alert("Password must be at leat 3 character and must contain at least one capital letter and one symbol")
            } else {
                cookiesLib.setCookie(username, pass);
                window.location.href = "index.html"
            }
        }
    }

}

let checkUserName = (username) => {
    let pattern = /^[a-zA-Z_]{3,}$/
    pattern = new RegExp(pattern);
    return pattern.test(username)
}

let checkpass = (pass) => {
    let pattern = /^(?=.*[A-Z])(?=.*[0-9])(?=.*[!@#$%^&*])[a-zA-Z0-9!@#$%^&*]{3,}$/
    return pattern.test(pass)
}





