
const clock = document.getElementById('clock');

function time() {

    const date = new Date()
    const hours = date.getHours()
    const minutes = date.getMinutes()
    const seconds = date.getSeconds()
    clock.innerHTML = `${hours} : ${minutes} : ${seconds}`

}
setInterval(time, 10);

console.dir(new Date)
