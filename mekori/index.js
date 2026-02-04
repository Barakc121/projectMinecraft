const tails = document.getElementsByClassName("tails")[0];
const body = document.querySelector("#body");

let currentTool = "";
let woodCount = 0;
let leavesCount = 0;



// יוצר את כל העמוד עצמו
for (let i = 0; i < 3000; i++) {
  const div = document.createElement("div");
  if (i < 1200) {
    div.className = "AllElemnts sky";
    div.id = i;
  } else if (i < 1300) {
    div.className = "AllElemnts soil";
  } else if (i < 1700) {
    div.className = "AllElemnts sand";
  } else if (i < 2700) {
    div.className = "AllElemnts stone";
  } else {
    div.className = "AllElemnts iron";
  }
  body.appendChild(div);
}

body.addEventListener("click", (e) => {
  if (e.target !== body) {
    if (e.target.classList.contains("transparent")) {
      e.target.className = "AllElemnts " + choice;
    } else {
      e.target.className = "AllElemnts transparent";
    }
  }
});
// יכול לבחור עם מה לבנות
const tailsList = ["soil", "sand", "stone", "iron", "wood", "leaves"];
for (let i = 0; i < tailsList.length; i++) {
  console.log(tailsList[i]);
  const div = document.createElement("div");
  div.className = tailsList[i];
  tails.append(div);
}

let choice = "sky";
body.addEventListener("click", (e) => {
  if (e.target !== body) e.target.className = choice;
});

tails.addEventListener("click", (e) => {
  choice = e.target.className;
});

const tailsח = document.querySelector(".tails");

// בניית עץ
// function tree() {
//   for (let i = 0; i < 500; i++) {
//     for (let j = 0; j < 500; j += 500) {
//       const div = document.getElementById(`${j + 1132}`);
//       div.className = "tree";
//     }
//   }
// }
// tree();

function createTree(baseId) {
  for (let i = 0; i < 5; i++) {
    document.getElementById(baseId - i * 100).className = "AllElemnts wood";
  }

  const leafOffsets = [-302, -300, -301, -298, -299, -400, -401, -399, -500];
  for (let i = 0; i < leafOffsets.length; i++) {
    document.getElementById(baseId + leafOffsets[i]).className =
      "AllElemnts leaves";
  }
}

function createRandomTrees(amount) {
  for (let i = 0; i < amount; i++) {
    let randomNum = Math.floor(Math.random() * 90) + 1105;
    createTree(randomNum);
  }
}

createRandomTrees(8);

const inventory = {
  dirt: 0,
  stone: 0,
  grass: 0,
  wood:0,
  person:0,
  leaves:0
};

const inv = document.createElement("div");
inv.className = "inventory";
inv.innerHTML = `grass:${inventory.grass}<br> dirt: ${inventory.dirt} <br> stone: ${inventory.stone} <br> wood: ${inventory.wood} <br> leaves: ${inventory.leaves}`;
tools.appendChild(inv);

function renderInv() {
  inv.textContent = `grass: ${inventory.grass} | dirt: ${inventory.dirt} | stone: ${inventory.stone} | wood: ${inventory.wood} | leaves: ${inventory.leaves}` ;
}

container.addEventListener("click", (e) => {

    if (e.target.className == 'sky' ) {
        if (!choice) return;

        const blockType = choice.split(" ")[0];

    if (blockType !== "sky") {
      if ((inventory[blockType] ?? 0) <= 0) return; 
      inventory[blockType] -= 1;           
      renderInv();
    }
        e.target.className = choice 
        tool = null
    }

    else  if (e.target.className == 'dirt item' && tool == 'shovel'){
        e.target.className = 'sky'
        inventory["dirt"] += 1
        renderInv()
    }

    else if (e.target.className == 'grass item' && tool == 'shovel'){
        e.target.className = 'sky'
        inventory["grass"] += 1
        renderInv()
    }

    else if (e.target.className == 'stone item' && tool == 'pickaxe') {
        e.target.className = 'sky'
         inventory["stone"] += 1
        renderInv()
    }
     else if (e.target.className === 'wood item' && tool === 'axe') {
        e.target.className = 'sky';
        inventory["wood"] += 1
        renderInv()
    }
    else if (e.target.className === 'leaves item' && tool === 'shears') {
      e.target.className = 'sky'
      inventory['leaves'] += 1
      renderInv()
    }

    else {
        
    }
});