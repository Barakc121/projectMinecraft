const body = document.querySelector("#body");
const tails = document.querySelector(".tails");

let currentTool = "";
let choice = "";

const inventory = {
    soil: 0,
    stone: 0,
    wood: 0,
    leaves: 0
};

for (let i = 0; i < 3000; i++) {
    const block = document.createElement("div");
    block.id = i;
    block.className = "AllElemnts sky";
    if (i >= 1200 && i < 1300) block.className = "AllElemnts soil";
    else if (i >= 1300 && i < 1700) block.className = "AllElemnts sand";
    else if (i >= 1700 && i < 2700) block.className = "AllElemnts stone";
    else if (i >= 2700) block.className = "AllElemnts iron";
    body.appendChild(block);
}

function renderInv() {
    document.getElementById("count-soil").innerText = inventory.soil;
    document.getElementById("count-stone").innerText = inventory.stone;
    document.getElementById("count-wood").innerText = inventory.wood;
    document.getElementById("count-leaves").innerText = inventory.leaves;
}

function harvest(block, type) {
    block.className = "AllElemnts sky";
    inventory[type] = inventory[type] + 1;
    renderInv();
}

function toolClick(element) {
    currentTool = element.id;
    choice = "";
    document.querySelectorAll('#tools div, .tails div').forEach(el => el.classList.remove('selected-item'));
    element.classList.add('selected-item');
}

const blocksToBuild = ["soil", "stone", "wood", "leaves"];
for (let type of blocksToBuild) {
    const div = document.createElement("div");
    div.className = type;
    div.onclick = function() {
        choice = type;
        currentTool = "";
        document.querySelectorAll('#tools div, .tails div').forEach(el => el.classList.remove('selected-item'));
        div.classList.add('selected-item');
    };
    tails.appendChild(div);
}

body.onclick = function(e) {
    const block = e.target;
    if (block === body) return;

    if (currentTool !== "") {
        if (currentTool === "shovel" && (block.classList.contains("soil") || block.classList.contains("sand"))) harvest(block, "soil");
        else if (currentTool === "pickaxe" && block.classList.contains("stone")) harvest(block, "stone");
        else if (currentTool === "axe" && block.classList.contains("wood")) harvest(block, "wood");
        else if (currentTool === "sword" && block.classList.contains("leaves")) harvest(block, "leaves");
    } 
    else if (choice !== "" && block.classList.contains("sky") && inventory[choice] > 0) {
        block.className = "AllElemnts " + choice;
        inventory[choice] = inventory[choice] - 1;
        renderInv();
    }
};

function createTree(startId) {
    for (let i = 0; i < 5; i++) {
        let part = document.getElementById(startId - (i * 100));
        if (part) part.className = "AllElemnts wood";
    }
    let top = startId - 500;
    let leafSpots = [top, top-1, top+1, top-100, top-101, top-99];
    for (let spot of leafSpots) {
        let leaf = document.getElementById(spot);
        if (leaf) leaf.className = "AllElemnts leaves";
    }
}

for (let i = 0; i < 6; i++) {
    let randomPos = Math.floor(Math.random() * 80) + 1110;
    createTree(randomPos);
}