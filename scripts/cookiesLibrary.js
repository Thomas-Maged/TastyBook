export let setCookie = (username, pass) => {
    document.cookie = username + "=" + pass;
}

export let getAllCookies = () => {
    let cookiesArr = []
    if (document.cookie === "") {
        return cookiesArr
    } else {
        let cookies = document.cookie.split(";")
        cookies.map((c) => {
            let cookieArr = c.split("=")
            let cookie = {
                "username": cookieArr[0].trim(),
                "Pass": cookieArr[1].trim()
            }
            cookiesArr.push(cookie)
        })
        return cookiesArr;
    }

}

export let cookiesCheck = (username) => {
    let cookies = getAllCookies();
    return cookies.find((c) => c.username === username)
}

