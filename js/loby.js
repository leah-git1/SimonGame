const hov2 = document.querySelector(".hov2")
const user = JSON.parse(localStorage.getItem("currentUser"))

hov2.textContent=`נצחונות: ${user.winner} כשלונות: ${user.fails}`