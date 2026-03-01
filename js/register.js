
const name = document.querySelector(".name")
const pass = document.querySelector(".pass")
const pass2 = document.querySelector(".pass2")
const bu1 = document.querySelector(".bu1")

//בדיקה לתקינות סיסמה
const checkPass = (a, b) => {
    if (a != b) {
        alert("סיסמאות אינן תואמות")
        return false
    }
    if (a.length < 8) {
        alert("הסיסמה צריכה להיות בת 8 תגים לפחות")
        return false
    }
    return true
}

//בדיקה אם קיים סיסמה זהה
const checkExist = (pas) => {
    const users = JSON.parse(localStorage.getItem("user"))
    if(users===null)
        return true
    console.log(users.length)
    for (let i = 0; i < users.length; i++) {
        console.log(users[i].password)
        if (users[i].password === pas) {
            alert("סיסמה קיימת, החלף סיסמה")
            return false
        }
    }
    return true
}

//רישום משתמש חדש ובדיקת תקינותו
bu1.addEventListener("click", () => {
    if (name.value === '') {
        alert("נא להכניס שם")
        return
    }
    if (checkPass(pass.value, pass2.value) === false)
        return
    if (!checkExist(pass.value))
        return
    const user = {
        usName: name.value,
        password: pass.value,
        fails: 0,
        winner: 0
    }
    let userArr = []
    const a = JSON.parse(localStorage.getItem("user"))
    if(a!=null)
        userArr = a
    console.log(a);
    
    console.log(userArr);
    userArr.push(user)
    console.log(userArr)
    localStorage.setItem("user", JSON.stringify(userArr))
    localStorage.setItem("currentUser", JSON.stringify(user))
    localStorage.setItem("index",userArr.length-1)
    window.location.replace("loby.html")
})


