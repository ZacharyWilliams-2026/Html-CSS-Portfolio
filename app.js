//Progress Bar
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

//Slider for referals

const comments = [

    {
        id: 1,
        commentMessage: "Zach built our website from the ground up and delivered more than we expected. Highly recommended!",
        commentUser: "Sarah M",
        commentCompany: "Founder, Bloom Beauty",
        commentImg: "images/rate.png"
    },
    {
        id: 2,
        commentMessage: "Professional, reliable and easty to work with. Our new site looks amazing and has already brought in new customers",
        commentUser: "James T",
        commentCompany: "Ceo, Apex Auto",
        commentImg: "images/rate.png"
    },
    {
        id: 3,
        commentMessage: "Great communication and attention to detail. I'll definetly work with Zach again on future projects",
        commentUser: "Liam R",
        commentCompany: "Owner, Grind House",
        commentImg: "images/rate.png"
    }

];

let currentIndex = 0;

const commentContainer = document.getElementById("comments-container");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");
const counter = document.getElementById("counter");

//Render one card

function showCard(index) {
    const comment = comments[index];

    commentContainer.innerHTML = `

    <div class="comment">
        <img src="${comment.commentImg}" alt="">
        <p>${comment.commentMessage}</p>
        <p>${comment.commentUser}</p>
        <p>${comment.commentCompany}</p>
    </div>
    `

    counter.textContent = `${index + 1} / ${comments.length}`;

    //disable buttons at start/end

    prevBtn.disabled = index === 0;
    nextBtn.disabled = index === comments.length - 1;

}

//Button click event

prevBtn.addEventListener("click", () => {
    if (currentIndex > 0) {
        currentIndex--;
        showCard(currentIndex)

    }
});

nextBtn.addEventListener("click", () => {
    if (currentIndex < comments.length - 1) {
        currentIndex++;
        showCard(currentIndex);
    }
});

//Show first card on load
showCard(currentIndex);

