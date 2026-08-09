const progress = document.getElementsByClassName("progress");

const progressValue = document.getElementsByClassName("skill-value");

function setProgres () {
    for (let i = 0; i < progress.length; i++) {
        progress[i].style.width = progressValue[i].textContent;
        progress[i].style.backgroundColor = "black";
        progress[i].style.height = '20px';
    }

}

setProgres();