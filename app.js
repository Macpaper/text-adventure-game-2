const inputBox = document.getElementById("textbox")
const gameTextContainer = document.getElementById("gameText") // div id="gameText"

// Array = List but in Javascript
// 10x10 map
function R() {
    return {
        name: "Empty",
        items: [],
        enemies: [],
        info: ""
    }
}

const player = {
    x: 0,
    y: 0
}

const map = [
    [R(), R(), R(), R(), R(), R(), R(), R(), R(), R()],
    [R(), R(), R(), R(), R(), R(), R(), R(), R(), R()],
    [R(), R(), R(), R(), R(), R(), R(), R(), R(), R()],
    [R(), R(), R(), R(), R(), R(), R(), R(), R(), R()],
    [R(), R(), R(), R(), R(), R(), R(), R(), R(), R()],
    [R(), R(), R(), R(), R(), R(), R(), R(), R(), R()],
    [R(), R(), R(), R(), R(), R(), R(), R(), R(), R()],
    [R(), R(), R(), R(), R(), R(), R(), R(), R(), R()],
    [R(), R(), R(), R(), R(), R(), R(), R(), R(), R()],
    [R(), R(), R(), R(), R(), R(), R(), R(), R(), R()],
]

map[0][0].name = "Start Room"

inputBox.addEventListener("keyup", function(e) {
    if (e.key == "Enter") {
        if (inputBox.value == "n") {
            movePlayer(0, -1)
        }
        if (inputBox.value == "e") {
            movePlayer(1, 0)
        }
        if (inputBox.value == "s") {
            movePlayer(0, 1)
        }
        if (inputBox.value == "w") {
            movePlayer(-1, 0)
        }
        inputBox.value = ""
    }
})

map[0][1].name = "Courtyard"
map[0][2].name = "Forge"
map[0][3].name = "Armory"

function movePlayer(dx, dy) {
    player.x += dx
    player.y += dy
    let gText = document.createElement("p")
    gText.innerHTML = "You are now inside the: " + map[player.y][player.x].name
    gameTextContainer.appendChild(gText)
}

