// Global variables
let playerAttack;
let enemyAttack;
let playerLives = 3;
let enemyLives = 3;

// Functions
function startGame() {
    let attackSection = document.getElementById("select-attack");
    attackSection.style.display = "none";

    let restartSection = document.getElementById("restart");
    restartSection.style.display = "none";

    let selectButton = document.getElementById("select-button");
    selectButton.addEventListener("click", selectPlayerMonster);

    let fireButton = document.getElementById("fire-button");
    fireButton.addEventListener("click", fireAttack);
    let waterButton = document.getElementById("water-button");
    waterButton.addEventListener("click", waterAttack);
    let earthButton = document.getElementById("earth-button");
    earthButton.addEventListener("click", earthAttack);

    let restartButton = document.getElementById("restart-button");
    restartButton.addEventListener("click", restartGame);
}

function selectPlayerMonster() {
    let monsterSection = document.getElementById("select-monster");
    monsterSection.style.display = 'none';

    let attackSection = document.getElementById("select-attack");
    attackSection.style.display = "block";

    let inputPlant = document.getElementById("plantmonster");
    let inputWater = document.getElementById("aquamonster");
    let inputFire = document.getElementById("firemonster");

    let playerMonsterSpan = document.getElementById("player-monster");

    if (inputPlant.checked) { playerMonsterSpan.innerHTML = "PlantMonster"; }
    else if (inputWater.checked) { playerMonsterSpan.innerHTML = "AquaMonster"; }
    else if (inputFire.checked) { playerMonsterSpan.innerHTML = "FireMonster"; }
    else { alert("Select a creature"); }

    selectEnemyMonster();
}

function selectEnemyMonster() {
    let randomMonster = randomNumber(1, 3);
    let enemyMonsterSpan = document.getElementById("enemy-monster");

    if (randomMonster == 1) { enemyMonsterSpan.innerHTML = "PlantMonster"; }
    else if (randomMonster == 2) { enemyMonsterSpan.innerHTML = "AquaMonster"; }
    else if (randomMonster == 3) { enemyMonsterSpan.innerHTML = "FireMonster"; }
}

// Player attack functions
function fireAttack() {
    playerAttack = "Fire 🔥";
    randomEnemyAttack();
}

function waterAttack() {
    playerAttack = "Water 💧";
    randomEnemyAttack();
}

function earthAttack() {
    playerAttack = "Earth 🍃";
    randomEnemyAttack();
}

function randomEnemyAttack() {
    let randomAttack = randomNumber(1, 3);

    if (randomAttack == 1) { enemyAttack = "Fire 🔥"; }
    else if (randomAttack == 2) { enemyAttack = "Water 💧"; }
    else if (randomAttack == 3) { enemyAttack = "Earth 🍃"; }

    battle();
}

function createMessage(result) {
    let messagesSection = document.getElementById("messages");
    let paragraph = document.createElement("p");

    paragraph.innerHTML = `Your monster attacked with <strong>${playerAttack}</strong>. 
    The enemy attacked with <strong>${enemyAttack}</strong>. 
    👉 <strong>${result}</strong>`;

    // assign class based on result
    if (result === "YOU WIN!") {
        paragraph.classList.add("message-win");
    } else if (result === "YOU LOSE") {
        paragraph.classList.add("message-lose");
    } else {
        paragraph.classList.add("message-tie");
    }

    messagesSection.appendChild(paragraph);
}

function finalMessage(finalResult) {
    let messagesSection = document.getElementById("messages");
    let paragraph = document.createElement("p");

    paragraph.innerHTML = finalResult;
    paragraph.classList.add("final-message");

    messagesSection.appendChild(paragraph);

    document.getElementById("fire-button").disabled = true;
    document.getElementById("water-button").disabled = true;
    document.getElementById("earth-button").disabled = true;

    let restartSection = document.getElementById("restart");
    restartSection.style.display = "block";
}

function checkLives() {
    if (playerLives == 0) { finalMessage("LOSE 🏴‍☠️"); }
    else if (enemyLives == 0) { finalMessage("WIN!! 🎇"); }
}

function battle() {
    let playerLivesSpan = document.getElementById("player-lives");
    let enemyLivesSpan = document.getElementById("enemy-lives");

    if (enemyAttack === playerAttack) { createMessage("TIE"); }
    else if (playerAttack === "Fire 🔥" && enemyAttack === "Earth 🍃") {
        createMessage("YOU WIN!");
        enemyLives -= 1;
        enemyLivesSpan.innerHTML = enemyLives;
    }
    else if (playerAttack === "Water 💧" && enemyAttack === "Fire 🔥") {
        createMessage("YOU WIN!");
        enemyLives -= 1;
        enemyLivesSpan.innerHTML = enemyLives;
    }
    else if (playerAttack === "Earth 🍃" && enemyAttack === "Water 💧") {
        createMessage("YOU WIN!");
        enemyLives -= 1;
        enemyLivesSpan.innerHTML = enemyLives;
    }
    else {
        createMessage("YOU LOSE");
        playerLives -= 1;
        playerLivesSpan.innerHTML = playerLives;
    }

    checkLives();
}

function restartGame() {
    location.reload();
}

function randomNumber(min, max) {
    return Math.floor(Math.random() * (max - min + 1) + min);
}

// Browser modifications
window.addEventListener("load", startGame);