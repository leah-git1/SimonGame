const start = document.querySelector(".start")
const simons = document.querySelectorAll(".sim")
console.log(simons)
let resArr = []
let clickArr = []
const user = JSON.parse(localStorage.getItem("currentUser"))
const users = JSON.parse(localStorage.getItem("user"))
const index = localStorage.getItem("index")
const fail = document.querySelector(".fail")
const try1 = document.querySelector(".try")
let flag = false

// Audio setup
const audioContext = new (window.AudioContext || window.webkitAudioContext)()
const frequencies = [261.63, 329.63, 392.00, 523.25] // C, E, G, C notes

function playBeep(frequency, duration = 0.3) {
    const oscillator = audioContext.createOscillator()
    const gainNode = audioContext.createGain()
    oscillator.connect(gainNode)
    gainNode.connect(audioContext.destination)
    oscillator.frequency.value = frequency
    oscillator.type = 'sine'
    gainNode.gain.setValueAtTime(0.3, audioContext.currentTime)
    gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + duration)
    oscillator.start(audioContext.currentTime)
    oscillator.stop(audioContext.currentTime + duration)
}

//פונקציה שמדליקה את כל הלחצנים שנבחרו
const randomLight = () => {
    clickArr = []
    const choice = Math.floor(Math.random() * 4)
    console.log(choice)
    resArr.push(simons[choice])
    console.log(resArr)
    flag = false
    console.log(flag)
    for (let index = 0; index < resArr.length; index++) {
        console.log("innnn for")
        setTimeout(() => {
            resArr[index].style.borderRadius = "50%"
            resArr[index].style.border = "10px solid rgb(255, 174, 0)"
            const soundIndex = Array.from(simons).indexOf(resArr[index])
            playBeep(frequencies[soundIndex])
            setTimeout(() => {
                resArr[index].style.borderradius = "0%"
                resArr[index].style.border = "0px solid rgb(255, 174, 0)"
                if (index === resArr.length - 1) {
                    flag = true
                }
            }, 500)
        }, 1000 * index)
        console.log("end for")
    }
}

//פונקציה להתחלת המשחק
const startGame = () => {
    start.disabled = true
    const resArr = []
    const clickArr = []
    console.log(flag)
    playBeep(523.25, 0.2)
    setTimeout(randomLight, 500)
}

//קליטת לחיצות מהמשתמש
for (let i = 0; i < 4; i++) {
    simons[i].addEventListener("click", (a) => {
        if (flag === false) {
            console.log("flag s false")
            return
        }
        else {
            setTimeout(() => {
            simons[i].style.borderRadius = "50%"
            simons[i].style.border = "4px solid rgb(255, 174, 0)"
            playBeep(frequencies[i], 0.2)
            setTimeout(() => {
                simons[i].style.borderRadius = "0%"
                simons[i].style.border = "0px solid rgb(255, 174, 0)"
            }, 50)
        }, 100)
        console.log("in func" + a)
        console.log(flag)
            clickArr.push(a.target)
            if (clickArr[clickArr.length - 1] !== resArr[clickArr.length - 1]) {
                console.log(resArr)
                console.log(resArr)
                clickArr = []
                resArr = []
                user.fails += 1
                users[index].fails += 1
                localStorage.setItem("user", JSON.stringify(users))
                localStorage.setItem("currentUser", JSON.stringify(user))
                playBeep(130, 0.5)
                fail.style.display = "grid"
                //start.disabled = false
            }
            else if (resArr.length === clickArr.length) {
                if (resArr.length % 8 === 0) {
                    user.winner += 1
                    users[index].winner += 1
                    localStorage.setItem("user", JSON.stringify(users))
                    localStorage.setItem("currentUser", JSON.stringify(user))
                    playBeep(659.25, 0.5)
                    const r = confirm("נצחת!!!!!!!!!\n לעבור לשלב הבא?")
                    if (!r)
                        window.location.replace("loby.html")
                }
                setTimeout(() => {
                    setTimeout(randomLight, 900);
                }, 100);
                clickArr = []
            }

        }
    })
}

//לחצן לתחילת משחק חדש לאחר GAME OVER
try1.addEventListener("click", () => {
    fail.style.display = "none"
    startGame()
})


start.addEventListener("click", startGame)
