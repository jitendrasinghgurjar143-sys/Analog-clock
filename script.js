const hourEl = document.querySelector(".hour");
const minuteEl = document.querySelector(".minute");
const secondeEl = document.querySelector(".second");
console.log(secondeEl);

function updateclock() {
    const currentDate = new Date ();
    setTimeout (updateclock, 1000);
    const hour = currentDate.getHours();
    const minute = currentDate.getMinutes();
    const second = currentDate.getSeconds();
    console.log(hour, minute, second);

    const hourDeg = (hour / 12) * 360;
    hourEl.style.transform = `rotate(${hourDeg}deg)`;

    const minuteDeg = (minute / 60) * 360;
    minuteEl.style.transform = `rotate(${minuteDeg}deg)`;

    const secondDeg = (second / 60) * 360;
    secondeEl.style.transform = `rotate(${secondDeg}deg)`;
}
updateclock();