const bodyContainer = document.querySelector(".body-container");

function createBoard() {
    for (let i = 1; i <= 25; i++) {
        for (let j = 1; j <= 40; j++) {
            
            let blockType = "sky";

            if (i >= 20) {
                blockType = "stone1";
            } else if (i >= 17) {
                blockType = "soil1";
            } else if (i === 16) {
                blockType = "grass1";
            } else if (i >= 12 && i <= 15 && [17, 25].includes(j)) {
                blockType = "wood1";
            } else if (i >= 9 && i <= 11 && j >= 15 && j <= 27) {
                if ([17, 18, 25, 26].includes(j) || (i === 11)) {
                    blockType = "leaves1";
                }
            }

            const block = document.createElement("div");
            block.classList.add(blockType);
            bodyContainer.appendChild(block);
        }
    }
}

function placeResources() {
    const stones = document.querySelectorAll(".stone1");
    const ores = ["gold", "diamond", "coal", "redstone"];

    stones.forEach(stone => {
        if (Math.random() < 0.1) {
            const randomOre = ores[Math.floor(Math.random() * ores.length)];
            stone.classList.add(randomOre);
        }
    });
}

createBoard();
placeResources();