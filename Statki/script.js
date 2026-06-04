let grid = {
}


let botGrid = {

}

let selectableBoats = [
    4, 3, 3, 2, 2, 2, 1, 1, 1, 1
]

let currentlySelectedBoat = null

let turn = "bot"

function won(who) {
    if (who === "bot") revealBotShips();
    document.getElementById('game-over').classList.remove('hidden')
    document.getElementById('game-over').innerHTML = `${who} won!`
    document.getElementById('reset-game').classList.remove('hidden')
}


function isPlacementValid(x, y, orientation, size, grid) {
    // Funkcja sprawdzająca, czy w danym miejscu na planszy znajduje się statek.
    const checkBoat = (dx, dy) => grid[`${x + dx}-${y + dy}`]?.boat; //Jak boat to jej wartość jak nie to undef


    for (let i = -1; i < size + 1; i++) {
        if ((orientation === "horizontal" && (checkBoat(i, 0) || checkBoat(i, 1) || checkBoat(i, -1))) ||
            (orientation === "vertical" && (checkBoat(0, i) || checkBoat(1, i) || checkBoat(-1, i)))) { //Da horizontal osX dla vert osY
            return false
        }
    }

    return true
}
function setStyles(cell, styling) {
    switch (styling) {
        case "empty":
            cell.className = "empty"
            break;
        case "hover-ship":
            cell.classList.remove("empty")
            cell.classList.add("hover-ship")
            break;
        case "boat":
            cell.classList.remove("empty")
            cell.classList.remove("hover-ship")
            cell.classList.remove("occupied-ship")
            cell.classList.add("ship")
            break;

        case "occupied":
            cell.classList.remove("empty")
            cell.classList.remove("ship")
            cell.classList.remove("hover-ship")
            cell.classList.add("occupied-ship")
    }
}

function makeShipHovered(x, y, orientation, size, grid, occupied = null) {
    for (let i = 0; i < size; i++) {
        if (orientation === "horizontal") {
            setStyles(grid[`${x + i}-${y}`].cell, occupied ?? "hover-ship") //Jeśli okupowana to hover-ship, jak nie to daj mu ocupied
        } else if (orientation === "vertical") {
            setStyles(grid[`${x}-${y + i}`].cell, occupied ?? "hover-ship")
        }
    }
}

function makeShipUnhovered(x, y, orientation, size, grid) {
    for (let i = 0; i < size; i++) {
        if (orientation === "horizontal") {
            let cell = grid[`${x + i}-${y}`]; // Pobiera komórkę z siatki na podstawie nowej pozycji poziomej + długość statku
            setStyles(cell.cell, cell.boat ? "boat" : "empty");
        } else if (orientation === "vertical") {
            // Pobiera komórkę z siatki na podstawie nowej pozycji pionowej
            let cell = grid[`${x}-${y + i}`];
            setStyles(cell.cell, cell.boat ? "boat" : "empty");
        }
    }
}

//Na potrzeby pokazania gdzie są statki bota
// function revealBotShips() {
//   Object.values(botGrid).forEach((cell) => {
//     if (cell.boat) {
//       cell.cell.classList.add("ship");
//       cell.cell.classList.remove("empty");
//     }
//   });
// }

// function that makes the start game button visible
function canStartGame() {
    document.getElementById('start-game').classList.remove('hidden')
}

function applyBoatListeners(boat) {
    // Funkcja dostosowująca pozycję statku, aby nie wyjść poza granice
    const adjustBoatPosition = (boat, x, y) => {
        const { orientation, size } = currentlySelectedBoat; // Ta składnia to tzw. destrukturyzacja. Wydobywasz wartości właściwości obiektu i przypisujesz je do zmiennych o tych samych nazwach
        x = orientation === "horizontal" ? Math.min(x, 10 - size) : x;
        y = orientation === "vertical" ? Math.min(y, 10 - size) : y;
        return { x: x, y: y };
    };
    boat.addEventListener("mouseover", (e) => {
        if (currentlySelectedBoat) {
            const { x, y } = adjustBoatPosition(
                currentlySelectedBoat,
                e.target.x,
                e.target.y
            ); // Pobierz nowe dostosowane współrzędne statku na podstawie pozycji myszy
            if (
                isPlacementValid(
                    // Sprawdź, czy umieszczenie statku na nowych współrzędnych jest prawidłowe
                    x,
                    y,
                    currentlySelectedBoat.orientation,
                    currentlySelectedBoat.size,
                    grid
                )
            ) {
                // Jeśli umieszczenie jest prawidłowe, pokazuj statek na nowych współrzędnych
                makeShipHovered(
                    x,
                    y,
                    currentlySelectedBoat.orientation,
                    currentlySelectedBoat.size,
                    grid
                );
            } else {
                // Jeśli umieszczenie nie jest prawidłowe, pokazuj statek na nowych współrzędnych z oznaczeniem "occupied"
                makeShipHovered(
                    x,
                    y,
                    currentlySelectedBoat.orientation,
                    currentlySelectedBoat.size,
                    grid,
                    "occupied"
                );
            }
        }
    });

    boat.addEventListener("mouseout", (e) => {
        if (currentlySelectedBoat) {
            // Pobierz dostosowane współrzędne statku na podstawie pozycji myszy
            const { x, y } = adjustBoatPosition(
                currentlySelectedBoat,
                e.target.x,
                e.target.y
            );
            // Ukryj statek na dostosowanych współrzędnych
            makeShipUnhovered(
                x,
                y,
                currentlySelectedBoat.orientation,
                currentlySelectedBoat.size,
                grid
            );
        }
    });

    boat.addEventListener("click", (e) => {
        if (currentlySelectedBoat) {
            // Pobierz dostosowane współrzędne statku na podstawie pozycji myszy
            const { x, y } = adjustBoatPosition(
                currentlySelectedBoat,
                e.target.x,
                e.target.y
            );
            // Sprawdź, czy umieszczenie statku na nowych współrzędnych jest prawidłowe
            if (
                isPlacementValid(
                    x,
                    y,
                    currentlySelectedBoat.orientation,
                    currentlySelectedBoat.size,
                    grid
                )
            ) {
                let ship = currentlySelectedBoat;
                currentlySelectedBoat = null;
                const index = selectableBoats.indexOf(ship.size); //Szuka pozycji statku
                index !== -1 && selectableBoats.splice(index, 1); //Jeśli indeks jest różny od -1 (czyli rozmiar statku został znaleziony w tablicy), usuwa ten rozmiar ze zbioru dostępnych statków
                refreshSelectableBoats();
                placeShip(x, y, ship.orientation, ship.size, grid);
                if (selectableBoats.length === 0) {
                    canStartGame();
                }
            }
        }
    });

    // Kliknięcie prawym przyciskiem myszy, aby obrócić statek
    boat.addEventListener("contextmenu", (e) => {
        e.preventDefault(); //Aby przeglądarka nie psuła contextmenu
        if (currentlySelectedBoat) {
            const { x: oldX, y: oldY } = adjustBoatPosition(
                //bierze stare x, y aby je dostosować
                currentlySelectedBoat,
                e.target.x,
                e.target.y
            );

            makeShipUnhovered(
                oldX,
                oldY,
                currentlySelectedBoat.orientation,
                currentlySelectedBoat.size,
                grid
            );

            currentlySelectedBoat.orientation =
                currentlySelectedBoat.orientation === "horizontal"
                    ? "vertical"
                    : "horizontal";

            const { x, y } = adjustBoatPosition(
                //Nowe x, y
                currentlySelectedBoat,
                e.target.x,
                e.target.y
            );
            const validityMessage = isPlacementValid(
                //Położenie git czy nie?
                x,
                y,
                currentlySelectedBoat.orientation,
                currentlySelectedBoat.size,
                grid
            )
                ? undefined //Jak Valid to true to undef else occupied
                : "occupied";

            makeShipHovered(
                x,
                y,
                currentlySelectedBoat.orientation,
                currentlySelectedBoat.size,
                grid,
                validityMessage
            );
        }
    });
}


function createGrid() {
    const gridElement = document.getElementById('player-container')
    gridElement.innerHTML = ''
    for (let i = 0; i < 10; i++) {
        for (let j = 0; j < 10; j++) {
            const cell = document.createElement('div')
            cell.classList.add('cell', "empty")
            cell.id = `${j}-${i}`
            cell.x = j
            cell.y = i
            applyBoatListeners(cell)
            gridElement.appendChild(cell)
            grid[`${j}-${i}`] = { cell: cell, boat: false, hit: false } //Info na temat danej kom
        }
    }
}
function refreshSelectableBoats() {
    document.getElementById('selectable-boats').innerHTML = ''
    selectableBoats.forEach(boat => createSelectableBoat(boat))
}

function createSelectableBoat(size) {
    const selectableBoatsContainer = document.getElementById('selectable-boats')
    let selectableBoat = document.createElement('div')
    selectableBoat.classList.add('selectable-boat')
    selectableBoat.classList.add(`boat-${size}`)
    selectableBoat.boatSize = size
    selectableBoat.addEventListener('click', (e) => {
        currentlySelectedBoat = { size: e.target.boatSize, orientation: 'horizontal' }
        selectableBoatsContainer.childNodes.forEach((child) => { //Usuń klase ze wszystkich child kontenera
            child.classList.remove('selected-boat')
        })
        e.target.classList.add('selected-boat')
    })
    selectableBoat.addEventListener('mouseover', (e) => {
        if (!e.target.classList.contains('selected-boat')) {
            e.target.classList.add('selectable-hover')
        }
    })
    selectableBoat.addEventListener('mouseout', (e) => {
        e.target.classList.remove('selectable-hover')
    })
    selectableBoatsContainer.appendChild(selectableBoat)
}
function placeShip(x, y, orientation, size, grid) {
    for (let i = 0; i < size; i++) {
        if (orientation === "horizontal") {
            grid[`${x + i}-${y}`].boat = true //Oznacz ze w kom jest statek
            if (grid === botGrid) continue
            setStyles(grid[`${x + i}-${y}`].cell, "boat") //Styl dla konkretnej kom
        } else if (orientation === "vertical") {
            grid[`${x}-${y + i}`].boat = true
            if (grid === botGrid) continue
            setStyles(grid[`${x}-${y + i}`].cell, "boat")
        }
    }
}
function checkIfAllBoatsSunk(grid) {
    return Object.values(grid).every(cell => !cell.boat || cell.hit) //Albo nie ma statku albo nie hit
}

function checkIfHit(x, y, firedGrid) {
    if (firedGrid[`${x}-${y}`].boat) { //Czy jest statek czy nie w kom
        firedGrid[`${x}-${y}`].cell.classList.add("hit")
        if (checkIfAllBoatsSunk(firedGrid)) { //Jak ni ma statków to win
            won(turn)
        }
        return true
    } else {
        firedGrid[`${x}-${y}`].cell.classList.add("miss")
        return false
    }
}

function firePlayer(x, y) {
    return fire(x, y, botGrid)
}
//Sprawdza czy bot nie strzelił w to samo 2 razy
const botFired = new Set()
function fireBot() {
    let fired = false
    while (!fired) {
        const x = Math.floor(Math.random() * 10)
        const y = Math.floor(Math.random() * 10)
        if (!botFired.has(`${x}-${y}`)) {
            botFired.add(`${x}-${y}`)
            fire(x, y, grid)
            fired = true //flaga ze strzelił
        }
    }
}

function fire(x, y, firedGrid) {
    if (firedGrid[`${x}-${y}`].hit) { alert("Byłeś tu (hehe)"); return; }
    firedGrid[`${x}-${y}`].hit = true
    if (!checkIfHit(x, y, firedGrid) || turn === "bot") {
        turn = turn === "bot" ? "player" : "bot"
        return false
    }
    return true
}

function applyBotListeners(cell) {
    cell.addEventListener('click', (e) => {
        const x = e.target.x
        const y = e.target.y
        if (!botGrid[`${x}-${y}`].hit) {
            if (turn !== "player") { alert("Nie twoja kolej!"); return; }
            if (!firePlayer(x, y)) {
                setTimeout(() => {
                    fireBot()
                }, 1000)
            }
        }
    })
}

function placeBotShips() {
    selectableBoats.forEach((boat) => {
        let placed = false
        while (!placed) {
            let x = Math.floor(Math.random() * 10)
            let y = Math.floor(Math.random() * 10)
            const orientation = Math.random() < 0.5 ? "horizontal" : "vertical"
            if (orientation === "horizontal" && x + boat > 10) x = 10 - boat;
            if (orientation === "vertical" && y + boat > 10) y = 10 - boat;
            if (isPlacementValid(x, y, orientation, boat, botGrid)) {
                placeShip(x, y, orientation, boat, botGrid)
                placed = true
            }
        }
    })
}
function createBotGrid() {
    const gridElement = document.getElementById('bot-container')
    gridElement.innerHTML = ''
    for (let i = 0; i < 10; i++) {
        for (let j = 0; j < 10; j++) {
            const cell = document.createElement('div')
            cell.classList.add('cell', "empty")
            cell.id = `bot-${j}-${i}`
            cell.x = j
            cell.y = i
            gridElement.appendChild(cell)
            applyBotListeners(cell)
            botGrid[`${j}-${i}`] = { cell: cell, boat: false, hit: false } //Dana komórka i jej wartosci
        }
    }
}
function addGameEventListeners() {
    document.getElementById('start-game').addEventListener('click', (e) => {
        turn = "player"
        document.getElementById('start-game').classList.add('hidden')
        document.getElementById('game-over').classList.add('hidden')
    })
    document.getElementById('reset-game').addEventListener('click', (e) => {
        document.getElementById('reset-game').classList.add('hidden')
        document.getElementById('game-over').classList.add('hidden')
        document.getElementById('start-game').classList.add('hidden')
        resetGame()
    })
}

function resetGame() {
    grid = {}
    botGrid = {}
    selectableBoats = [4, 3, 3, 2, 2, 2, 1, 1, 1, 1]
    currentlySelectedBoat = null
    turn = "bot"
    addGameEventListeners()
    createGrid()
    createBotGrid()
    refreshSelectableBoats()
    placeBotShips()
    revealBotShips()
}
resetGame()
