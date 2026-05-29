

function checkAnswer(answer) {

    let result = document.getElementById("quizResult");

    if(answer === "correct") {

        result.innerHTML = "Correct Answer!";
        result.style.color = "green";

    }
    else {

        result.innerHTML = "Wrong Answer!";
        result.style.color = "red";
    }
}




async function getJoke() {

    let response = await fetch("https://official-joke-api.appspot.com/random_joke");

    let data = await response.json();

    document.getElementById("joke").innerHTML =
        data.setup + " - " + data.punchline;
}