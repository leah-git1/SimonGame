const name = document.querySelector(".name")
const pass = document.querySelector(".pass")
const bu2 = document.querySelector(".bu2")

//בדיקה אם משתמש קיים וההכנסה ללובי
bu2.addEventListener("click", () => {
    console.log("in")
    const users = JSON.parse(localStorage.getItem("user"))
    if (users === null) {
        const r = confirm("המשתמש לא קיים הרשם עכשו!")
        if (r)
            window.location.replace("register.html")
        return
    }
    console.log(users.length)
    for (let i = 0; i < users.length; i++) {
        console.log(users[i].password)
        console.log(users[i].password, pass.value, users[i].usName, name.value)
        if (users[i].password === pass.value && users[i].usName === name.value) {
            console.log("if");
            localStorage.setItem("currentUser", JSON.stringify(users[i]))
            localStorage.setItem("index", i)
            console.log(users[i])
            window.location.replace("loby.html")
            return
        }
    }
    const r = confirm("המשתמש לא קיים הרשם עכשו!")
    if (r)
        window.location.replace("register.html")
})