const newYear = new Date("January 1, 2027 00:00:00").getTime();



function updateTimer() {



    const now = new Date().getTime();



    const difference = newYear - now;



    const days = Math.floor(difference / (1000 * 60 * 60 * 24));



    const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));



    const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));



    const seconds = Math.floor((difference % (1000 * 60)) / 1000);



    document.getElementById("days").textContent = days;

    document.getElementById("hours").textContent = hours;

    document.getElementById("minutes").textContent = minutes;

    document.getElementById("seconds").textContent = seconds;



    if (difference <= 0) {

        document.querySelector("h1").textContent = "С Новым годом!";

    }

}



updateTimer();



setInterval(updateTimer, 1000);





// СМЕНА ТЕМЫ



document.getElementById("themeBtn").onclick = function() {

    document.body.classList.toggle("light");

};





// ПОДАРОК



document.getElementById("giftBtn").onclick = function() {



    document.getElementById("modalTitle").textContent = "🎁   Твой подарок!";



    document.getElementById("modalText").textContent =

    "Желаю тебе счастья, здоровья, успехов и исполнения всех желаний!";



    document.getElementById("modal").style.display = "flex";

};





// ЗАКРЫТИЕ ОКНА



document.getElementById("closeBtn").onclick = function() {

    document.getElementById("modal").style.display = "none";

};





// АДВЕНТ-КАЛЕНДАРЬ



const calendar = document.getElementById("calendar");



for (let i = 1; i <= 15; i++) {



    const day = document.createElement("button");



    day.textContent = i;

    day.className = "day";



    day.onclick = function() {



        day.classList.add("opened");



        document.getElementById("modalTitle").textContent =

        "🎄   День " + i;



        document.getElementById("modalText").textContent =

        "Пусть этот день принесёт тебе радость и хорошее настроение!";



        document.getElementById("modal").style.display = "flex";

    };



    calendar.appendChild(day);

}





// НОВЫЕ ПОЖЕЛАНИЯ



const wishes = [

    "Пусть все мечты сбываются! ✨  ",

    "Желаю счастья, здоровья и добра! ❤️  ",

    "Пусть год будет наполнен чудесами! 🎄  ",

    "Побольше радости и приятных моментов! ❄",

    "Пусть удача всегда будет рядом! ⭐  "

];



document.getElementById("wishBtn").onclick = function() {



    const random = Math.floor(Math.random() * wishes.length);



    document.getElementById("wish").textContent = wishes[random];

};





// МУЗЫКА



let audio = new Audio("music.mp3");



audio.loop = true;



document.getElementById("musicBtn").onclick = function() {



    if (audio.paused) {



        audio.play();



        this.textContent = "♫ Выключить музыку";



    } else {



        audio.pause();



        this.textContent = "♫ Включить музыку";

    }

};
