import * as cookiesLib from './cookiesLibrary.js'

let login = () => {
    let username = document.getElementById("username").value.trim()
    let pass = document.getElementById("password").value.trim()
    if (username === "" || pass === "") {
        alert("You must enter the username and password")
    } else {
        let user = cookiesLib.cookiesCheck(username)
        if (!user) {
            alert("Wrong username")
            document.getElementById("username").value = ""
            document.getElementById("password").value = ""
            window.location.href = "signup.html"
        } else if (user.Pass !== pass) {            
            alert("Wrong Password")
            document.getElementById("password").value = ""
            window.location.href = "signup.html"
        } else {
            window.location.href = "home.html"
        }
    }
}
document.getElementById("loginBtn").addEventListener("click", login)
