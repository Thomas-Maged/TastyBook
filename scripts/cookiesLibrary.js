export let setCookie = (username, pass)=>{
    document.cookie = username + "=" + pass;
}

export let getAllCookies = ()=>{
    console.log(document.cookie);
    let cookies = document.cookie.split(";")
    let cookiesArr = []
    cookies.map((c)=>{
        let cookieArr = c.split("=")
        let cookie = {
            "username": cookieArr[0].trim(),
            "Pass": cookieArr[1].trim()
        }
        cookiesArr.push(cookie)
    })
    return cookiesArr;
}

export let cookiesCheck = (username)=>{
    let cookies = getAllCookies();
    return cookies.find((c)=>c.username===username)
}

