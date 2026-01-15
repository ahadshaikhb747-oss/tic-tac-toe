let boxs=document.querySelectorAll(".box");
let resetbut = document.querySelector("#Reset-but");
let msg= document.querySelector("#msg");
let newgameButton=document.querySelector("#newgame-btn");
let msgContainer=document.querySelector(".msg-continer");
let turnx= true;
let winPattern = [
    [0,1,2],
    [0,3,6],
    [0,4,8],
    [1,4,7],
    [2,5,8],
    [2,4,6],
    [6,7,8],
];
const resetgame = () => {
    turnx = true;
    enabledBoxes();
    msgContainer.classList.add("hide");
}

boxs.forEach((box) => {
    box.addEventListener("click",() => {
        if(turnx){
            box.innerText ="X";
            turnx = false;
        }else{
            box.innerText="O";
            turnx= true;
        }
        box.disabled = true; 

        checkWinner();
    });
})
const enabledBoxes = () =>{
    for(let boxes of boxs){
        boxes.disabled =false;
        boxes.innerText="";
    }
}
const disabledBoxes = () =>{
    for(let boxes of boxs){
        boxes.disabled =true;
    }
}
const showWinner = (winner) =>{
    msg.innerText=`Congratulation,Winner is ${winner}`;
    msgContainer.classList.remove("hide");
    disabledBoxes();
    winConfetti();
}
const checkWinner = () => {
    for (let pattern of winPattern){
        let pos1val=boxs[pattern[0]].innerText;
        let pos2val=boxs[pattern[1]].innerText;
        let pos3val=boxs[pattern[2]].innerText;

        if (pos1val != "" && pos2val != "" && pos3val != ""){
            if(pos1val === pos2val && pos2val === pos3val){
                console.log("WINNER",pos1val);
                showWinner(pos1val);
            }
        }
    }
};
newgameButton.addEventListener("click",resetgame);
resetbut.addEventListener("click",resetgame);

const winConfetti = () => {
    const count = 200,
  defaults = {
    origin: { y: 0.7 },
  };

function fire(particleRatio, opts) {
  confetti(
    Object.assign({}, defaults, opts, {
      particleCount: Math.floor(count * particleRatio),
    })
  );
}

fire(0.25, {
  spread: 26,
  startVelocity: 55,
});

fire(0.2, {
  spread: 60,
});

fire(0.35, {
  spread: 100,
  decay: 0.91,
  scalar: 0.8,
});

fire(0.1, {
  spread: 120,
  startVelocity: 25,
  decay: 0.92,
  scalar: 1.2,
});

fire(0.1, {
  spread: 120,
  startVelocity: 45,
});
}