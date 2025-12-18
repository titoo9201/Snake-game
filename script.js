
// board setup
const board = document.querySelector(".board");
const startbtn=document.querySelector(".btn-start");
const model=document.querySelector(".model");
const startgame=model.querySelector(".start-game");
const gameover=document.querySelector(".game-over");
const restartbtn=document.querySelector(".btn-restart");
const score=document.querySelector("#score");
const highscore=document.querySelector("#high-score");
const timer=document.querySelector("#time");
let sc=0;
let hs=localStorage.getItem("highscore")?parseInt(localStorage.getItem("highscore")):0;
highscore.innerText=hs;
let time=`00-00`;
const blockheight = 30;
const blockwidth = 30;
const cols = Math.floor(board.clientWidth / blockwidth);
const rows = Math.floor(board.clientHeight / blockheight);
let intervalid=null
let timeintervalid=null
let food={x:Math.floor(Math.random()*rows),y:Math.floor(Math.random()*cols)}
const blocks = [];
let snake = [
  {
    x: 1,
    y: 3,
  },

]; // initial snake length is 3

let direction='down';

// creating grid blocks

for (let row = 0; row < rows; row++) {
  for (let col = 0; col < cols; col++) {
    const block = document.createElement("div");
    block.classList.add("block");
    board.appendChild(block);
    blocks[`${row}-${col}`] = block;
  }
}

// actual logic of snake game
function SnakeRender()
{
  let head=null;
  blocks[`${food.x}-${food.y}`].classList.add("food");


   if(direction==='left')
   {  head={x:snake[0].x,y:snake[0].y-1}

   }

   else if(direction==='right')
   {  head={x:snake[0].x,y:snake[0].y+1}    
    }

    else if(direction==='down')
    {
        head={x:snake[0].x+1,y:snake[0].y}
    }

    else if(direction==='up')
    {
        head={x:snake[0].x-1,y:snake[0].y}  
    }


    //remove tail from the grid 
    snake.forEach((segment) => {
      const b = blocks[`${segment.x}-${segment.y}`];
      if (b) b.classList.remove("fill");
    });

// collision with the wall   
    if(head.x<0||head.x>=rows||head.y<0||head.y>=cols)
    {
        alert("OPPPS! Game Over ☹️😵‍💫")
        clearInterval(intervalid)
        clearInterval(timeintervalid) 
        model.style.display="flex";
        startgame.style.display="none";
        gameover.style.display="flex";
        return;
    }
// food consume
    if(head.x===food.x && head.y===food.y)
    {
        blocks[`${food.x}-${food.y}`].classList.remove("food");
        food={x:Math.floor(Math.random()*rows),y:Math.floor(Math.random()*cols)};
        blocks[`${food.x}-${food.y}`].classList.add("food");
        snake.unshift(head);
        sc+=10;
        score.innerText=sc;
        if(sc>hs)
        {
          hs=sc;
          localStorage.setItem("highscore",hs.toString());
      
          highscore.innerText=hs;
        
        }

    }

    else {
    snake.unshift(head);
    snake.pop();
    }
    // push new head and remove tail (normal movement)
  

    snake.forEach(segment=>{
     blocks[`${segment.x}-${segment.y}`].classList.add("fill")
        
    })
}





startbtn.addEventListener("click",()=>{
    intervalid= setInterval(()=>{
   
        SnakeRender()
     },300)
      model.style.display="none";
      timeintervalid=setInterval(() => {
        let [min,sec]=time.split("-").map(Number);
        if(sec===59)
        {
          min+=1;
          sec=0;
        }
        else {
          sec+=1;

        }
        time=`${min}-${sec}`
        timer.innerText=time;
        
      }, 1000);
})
restartbtn.addEventListener("click", restartGame)
// restart game function
 function restartGame(){
  blocks[`${food.x}-${food.y}`].classList.remove("food");
  snake.forEach((segment) => {
    const b = blocks[`${segment.x}-${segment.y}`];
    if (b) b.classList.remove("fill");
  });

    model.style.display="none";
    gameover.style.display="none";
    direction='down';
    snake=[{x:1,y:3}];
    food={x:Math.floor(Math.random()*rows),y:Math.floor(Math.random()*cols)};
   intervalid= setInterval(()=>{
   
        SnakeRender()
     },300)
     sc=0;
     score.innerText=sc;
     time=`00-00`;
     timer.innerText=time;
     highscore.innerText=hs;
 }

// keyboard input
window.addEventListener("keydown", (e) => {
  const key = e.key;
  if (["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight"].includes(key)) {
    e.preventDefault(); 
  }

  if ((key === "ArrowUp" || key === "w" || key === "W") && direction !== "down") {
    direction = "up";
  } else if ((key === "ArrowDown" || key === "s" || key === "S") && direction !== "up") {
    direction = "down";
  } else if ((key === "ArrowLeft" || key === "a" || key === "A") && direction !== "right") {
    direction = "left";
  } else if ((key === "ArrowRight" || key === "d" || key === "D") && direction !== "left") {
    direction = "right";
  }
});