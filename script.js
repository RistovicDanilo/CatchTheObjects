const gameCanvas = document.getElementById("gameCanvas");

const ctx = gameCanvas.getContext("2d");

const restartButton = document.getElementById("restartButton");

const background = new Image();
background.src = "images/pozadina.jpg";

const basketImage = new Image();
basketImage.src = "images/korpa.png";

const appleImage = new Image();
appleImage.src = "images/jabuka.png";

const strawberryImage = new Image();
strawberryImage.src = "images/jagoda.png";

const coconutImage = new Image();
coconutImage.src = "images/kokos.png";

const pineappleImage = new Image();
pineappleImage.src = "images/ananas.png";

const mandarinaImage = new Image();
mandarinaImage.src = "images/mandarina.png";

const narandzaImage = new Image();
narandzaImage.src = "images/narandza.png";

const dragonImage = new Image();
dragonImage.src = "images/dragonFruit.png";

function drawBackground(background){
    if(background.complete && background.naturalWidth> 0){
        ctx.drawImage(background, 0, 0, gameCanvas.width, gameCanvas.height);
    }
}

const fruits = [
    appleImage,
    strawberryImage,
    coconutImage,
    pineappleImage,
    mandarinaImage,
    narandzaImage,
    dragonImage

];

function getRandomFruit(){
    const randomIndex = Math.floor(Math.random() * fruits.length);
    return fruits[randomIndex];
}

function restartGame(){
    score = 0;
    lives = 3;
    fallSpeed = 2;
    gameOver = false;

    for(let i = 0; i<fallingObject.length; i++){
        fallingObject[i].x = getRandom(fallingObject[i]);
        fallingObject[i].y = -fallingObject[i].height;
    }

    restartButton.style.display = "none";

    gameLoop();
}

const basket = {
    x: 350,
    y: 440,
    width: 150,
    height: 50
};

function getRandom(fallingObject){
    return Math.random() * (gameCanvas.width - fallingObject.width);
}

const fallingObject = [
    { x: 100, y: -50, width: 70, height: 70, image: getRandomFruit()},
    { x: 250, y: -150, width: 70, height: 70 , image: getRandomFruit()},
    { x: 400, y: -300, width: 70, height: 70, image: getRandomFruit()},
    
];

let fallSpeed = 2;

let score = 0;
let lives = 5;
let gameOver = false;

let moveLeft = false;
let moveRight = false;
let basketSpeed = 6;

function updateFallingObject(fallingObject){
    fallingObject.y += fallSpeed;
}

function resetFallingObject(fallingObject){

    if(checkCollision(basket,fallingObject)){
        fallingObject.y = -fallingObject.height;
        fallingObject.x = getRandom(fallingObject);
        fallingObject.image = getRandomFruit();
        score++;
        fallSpeed += 0.1;

        if(fallSpeed > 4.5){
            fallSpeed = 4.5;
        }
    }

    if(fallingObject.y > gameCanvas.height){
        fallingObject.y = -fallingObject.height;
        fallingObject.x = getRandom(fallingObject);
        fallingObject.image = getRandomFruit();
        lives--;
    }

    if(checkGameOver(lives)){
        gameOver = true;
    }

}

function checkCollision(basket, fallingObject){

    return(
        basket.x < fallingObject.x + fallingObject.width &&
        basket.x + basket.width > fallingObject.x &&
        basket.y < fallingObject.y + fallingObject.height &&
        basket.y + basket.height > fallingObject.y
    );
}

function checkGameOver(lives){
    return lives <= 0;
}


function drawBasket(basket){
    

    ctx.drawImage(
        basketImage,
        basket.x ,
        basket.y,
        basket.width,
        basket.height
    );
}

function drawFallingObject(fallingObject){
    

    ctx.drawImage(
        fallingObject.image,
        fallingObject.x,
        fallingObject.y,
        fallingObject.width,
        fallingObject.height
    );
}

function drawScore(score){
    ctx.fillStyle = "rgba(237, 114, 13, 0.6)";
    ctx.fillRect(15, 10, 140, 40);

    ctx.fillStyle = "white";
    ctx.font = "bold 22px Arial";
    ctx.fillText("Score: " + score, 25, 38);
}

function drawLives(lives){
    ctx.fillStyle = "rgba(237, 114, 13, 0.6)";
    ctx.fillRect(645, 10, 140, 40);

    ctx.fillStyle = "white";
    ctx.font = "bold 22px Arial";
    ctx.fillText("Lives: " + lives, 655, 38);
}

function moveBasket(){

    if(moveLeft){
        basket.x -= basketSpeed;
    }

    if(moveRight){
        basket.x += basketSpeed;
    }

    if(basket.x < 0){
        basket.x = 0;
    }

    if(basket.x + basket.width > gameCanvas.width){
        basket.x = gameCanvas.width - basket.width;
    }

}
function clearCanvas(){
    ctx.clearRect(0,0,gameCanvas.width, gameCanvas.height)
}

function render(){
    clearCanvas();
    drawBackground(background);
    drawBasket(basket);
    

    for(let i = 0; i<fallingObject.length; i++){
        drawFallingObject(fallingObject[i]);
    }
    
    drawScore(score);
    drawLives(lives);
    
}




function gameLoop(){

    moveBasket();

    if(gameOver){
        
        ctx.fillStyle = "yellow";
        ctx.font = "50px Arial";
        ctx.fillText("GAME OVER", 250, 250);
        restartButton.style.display = "block";
        return;
    }

    for (let i = 0; i<fallingObject.length; i++){
        updateFallingObject(fallingObject[i]);
        resetFallingObject(fallingObject[i]);
    }
    
    render();

    requestAnimationFrame(gameLoop);
}

document.addEventListener("keydown", function(event){

    if(event.key === "ArrowLeft"){
        moveLeft = true;
    }

    if(event.key === "ArrowRight"){
        moveRight = true;
    }

})

document.addEventListener("keyup", function(event){

    if(event.key === "ArrowLeft"){
        moveLeft = false;
    }

    if(event.key === "ArrowRight"){
        moveRight = false;
    }
    
});

restartButton.addEventListener("click", restartGame);


gameLoop();
