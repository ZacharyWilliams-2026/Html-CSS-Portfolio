const progress = document.getElementsByClassName("skill-item");

const progressValue = document.getElementsByClassName("skill-value");

function setProgres () {
    for (let i = 0; 1 < progress.length; i++) {
        progress[i].style.width = progressValue[i].textContent;
        progress[i].style.backgroundColor = "black";
    }

}

setProgres();