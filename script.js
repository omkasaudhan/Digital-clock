function updateClock(){

    const now = new Date();

    let hours = now.getHours();
    let minutes = now.getMinutes();
    let seconds = now.getSeconds();

    hours = hours < 10 ? "0" + hours : hours;
    minutes = minutes < 10 ? "0" + minutes : minutes;
    seconds = seconds < 10 ? "0" + seconds : seconds;

    const time = hours + ":" + minutes + ":" + seconds;

    const days = ["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"];
    const months = ["January","February","March","April","May","June","July","August","September","October","November","December"];

    const day = days[now.getDay()];
    const date = now.getDate();
    const month = months[now.getMonth()];
    const year = now.getFullYear();

    const fullDate = day + ", " + date + " " + month + " " + year;

    document.getElementsByClassName("time")[0].innerHTML = time;

    document.getElementsByClassName("date")[0].innerHTML = fullDate;
}

setInterval(updateClock,1000);

updateClock();