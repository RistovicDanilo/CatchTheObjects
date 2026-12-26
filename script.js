const gameCanvas = document.getElementById("gameCanvas");

const ctx = gameCanvas.getContext("2d");

const basket = {
    x: 350,
    y: 440,
    width: 100,
    height: 40
};

const fallingObject = {
    x: 200,
    y: 50,
    width: 30,
    height: 30
};

const fallSpeed = 2;

let score = 0;
let lives = 3;
let gameOver = false;

function updateFallingObject(fallingObject){
    fallingObject.y += fallSpeed;
}

function resetFallingObject(fallingObject){

    if(checkCollision(basket,fallingObject)){
        fallingObject.y = -fallingObject.height;
        score++;
    }

    if(fallingObject.y > gameCanvas.height){
        fallingObject.y = -fallingObject.height;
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
    ctx.fillStyle="orange";

    ctx.fillRect(
        basket.x ,
        basket.y,
        basket.width,
        basket.height
    );
}

function drawFallingObject(fallingObject){
    ctx.fillStyle = "red";

    ctx.fillRect(
        fallingObject.x,
        fallingObject.y,
        fallingObject.width,
        fallingObject.height
    );
}

function drawScore(score){
    ctx.fillStyle = "white";

    ctx.font = "24px Arial";

    ctx.fillText("Score " + score, 20, 35);
}

function drawLives(lives){
    ctx.fillStyle = "white";
    ctx.font = "24px Arial";
    ctx.fillText("Lives " + lives, 680, 35);
}

function clearCanvas(){
    ctx.clearRect(0,0,gameCanvas.width, gameCanvas.height)
}

function render(){
    clearCanvas();
    drawBasket(basket);
    drawFallingObject(fallingObject);
    drawScore(score);
    drawLives(lives);
    
}




function gameLoop(){

    if(gameOver){
        render();
        ctx.fillStyle = "yellow";
        ctx.font = "50px Arial";
        ctx.fillText("GAME OVER", 250, 250);
        return;
    }

    updateFallingObject(fallingObject);
    resetFallingObject(fallingObject);
    
    render();

    requestAnimationFrame(gameLoop);
}

document.addEventListener("keydown", function(event){

    if(event.key === "ArrowLeft"){
        basket.x -= 10;
    }

    if(event.key === "ArrowRight"){
        basket.x += 10;
    }

    if(basket.x < 0){
        basket.x = 0;
    }

    if(basket.x + basket.width > gameCanvas.width){
        basket.x = gameCanvas.width - basket.width;
    }

    render();

})


gameLoop();
