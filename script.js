let op = document.querySelectorAll("img");
let user_score = 0;
let comp_score = 0;

op.forEach((img) => {
  img.addEventListener("click", () => {
    let user_op = img.id;
    comp(user_op);
  });
});

let comp = (user_op) => {
  let options = ["rock", "paper", "scissor"];
  let idx = Math.floor(Math.random() * 3); //generates number from 0-2
  let comp_op = options[idx]; //access options with generated number using index
  score(user_op, comp_op);
};

let score = (user_op, comp_op) => {
  let screen = document.getElementById("result");
  let user_scr = document.getElementById("user_score");
  let comp_scr = document.getElementById("comp_score");

  console.log("user:", user_op);
  console.log("comp:", comp_op);

  if (user_op === comp_op) {
    screen.innerText = "Match Tie";
    screen.style.backgroundColor = "yellow";
    screen.style.color = "black";
  } else if (
    (user_op === "rock" && comp_op === "scissor") ||
    (user_op === "paper" && comp_op === "rock") ||
    (user_op === "scissor" && comp_op === "paper")
  ) {
    user_score++;
    screen.innerText = "You Won!";
    screen.style.backgroundColor = "green";
    screen.style.color = "white";
  } else {
    comp_score++;
    screen.innerText = "Computer Won!";
    screen.style.backgroundColor = "red";
    screen.style.color = "white";
  }
  user_scr.innerText = user_score;
  comp_scr.innerText = comp_score;
};
