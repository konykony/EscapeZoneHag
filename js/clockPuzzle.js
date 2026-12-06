const CLOCK_PIECE_COUNT = 9;
const CLOCK_IMAGE_URL = "../../img/0505/puzzle03.png";
const CLOCK_SHUFFLE_VERSION = 2;

function getClockPuzzleState() {
	const storageKey = isStagePreviewMode() ? "ezClockPuzzleTest" : "ezClockPuzzle";
	const saved = getJsonFromStorage(storageKey);
	if (!saved || !Array.isArray(saved.collected)) {
		return { collected: [], tiles: [], solved: false, shuffleVersion: 0 };
	}
	return {
		collected: [...new Set(saved.collected.filter((piece) => Number.isInteger(piece) && piece >= 1 && piece <= CLOCK_PIECE_COUNT))],
		tiles: Array.isArray(saved.tiles) && saved.tiles.length === CLOCK_PIECE_COUNT ? saved.tiles : [],
		solved: saved.solved === true,
		shuffleVersion: Number.isInteger(saved.shuffleVersion) ? saved.shuffleVersion : 0
	};
}

function saveClockPuzzleState(state) {
	const storageKey = isStagePreviewMode() ? "ezClockPuzzleTest" : "ezClockPuzzle";
	setJsonToStorage(storageKey, state);
}

function shuffledClockTiles() {
	const piecesAreNeighbors = (first, second) => {
		const rowDistance = Math.abs(Math.floor(first / 3) - Math.floor(second / 3));
		const columnDistance = Math.abs((first % 3) - (second % 3));
		return rowDistance + columnDistance === 1;
	};
	const hasNeighboringPieces = (tiles) => tiles.some((piece, slot) => {
		const row = Math.floor(slot / 3);
		const column = slot % 3;
		const rightPiece = column < 2 ? tiles[slot + 1] : null;
		const lowerPiece = row < 2 ? tiles[slot + 3] : null;
		return (rightPiece !== null && piecesAreNeighbors(piece, rightPiece))
			|| (lowerPiece !== null && piecesAreNeighbors(piece, lowerPiece));
	});

	let tiles;
	let attempts = 0;
	do {
		tiles = Array.from({ length: CLOCK_PIECE_COUNT }, (_, index) => index);
		for (let index = tiles.length - 1; index > 0; index--) {
			const swapIndex = Math.floor(Math.random() * (index + 1));
			[tiles[index], tiles[swapIndex]] = [tiles[swapIndex], tiles[index]];
		}
		attempts++;
	} while (attempts < 1000 && (tiles.some((tile, index) => tile === index) || hasNeighboringPieces(tiles)));
	if (tiles.some((tile, index) => tile === index) || hasNeighboringPieces(tiles)) {
		tiles = [4, 8, 3, 2, 6, 1, 7, 0, 5];
	}

	return tiles;
}

function renderClockPuzzle() {
	const state = getClockPuzzleState();
	if (!isStagePreviewMode() && state.collected.length !== CLOCK_PIECE_COUNT) {
		$("#clock-puzzle-locked").prop("hidden", false);
		$("#clock-puzzle-game").prop("hidden", true);
		return;
	}
	$("#clock-puzzle-locked").prop("hidden", true);
	$("#clock-puzzle-game").prop("hidden", false);
	if (state.tiles.length !== CLOCK_PIECE_COUNT || (!state.solved && state.shuffleVersion < CLOCK_SHUFFLE_VERSION)) {
		state.tiles = shuffledClockTiles();
		state.shuffleVersion = CLOCK_SHUFFLE_VERSION;
		saveClockPuzzleState(state);
	}
	$("#clock-answer-panel").prop("hidden", !state.solved);
	if (clockLockTrigger) clockLockTrigger.hidden = !state.solved;
	const board = document.getElementById("clock-board");
	board.replaceChildren();
	state.tiles.forEach((pieceIndex, slotIndex) => {
		const tile = document.createElement("button");
		tile.type = "button";
		tile.className = "clock-tile";
		tile.dataset.slotIndex = slotIndex;
		tile.setAttribute("aria-label", `시계 퍼즐 조각 ${slotIndex + 1}`);
		const sourceRow = Math.floor(pieceIndex / 3);
		const sourceColumn = pieceIndex % 3;
		tile.style.backgroundImage = `url("${CLOCK_IMAGE_URL}")`;
		tile.style.backgroundPosition = `${sourceColumn * 50}% ${sourceRow * 50}%`;
		if (pieceIndex === slotIndex) tile.classList.add("is-correct");
		tile.addEventListener("click", () => {
			if (suppressClockClick) return;
			selectClockTile(slotIndex);
		});
		board.appendChild(tile);
	});
	if (state.solved) {
		$("#clock-puzzle-status").text("시계가 완성됐어요!");
		return;
	}
	if (state.tiles.every((piece, slot) => piece === slot)) {
		state.solved = true;
		saveClockPuzzleState(state);
		renderClockPuzzle();
		return;
	}
	$("#clock-puzzle-status").text("시계 그림을 완성해 주세요.");
}

let selectedClockSlot = null;
let activeClockDrag = null;
let suppressClockClick = false;
let clockDragGhost = null;
let clockLockTrigger = null;
let clockEnteredCode = "";

function renderClockLockDisplay() {
	const display = document.getElementById("clock-lock-display");
	if (!display) return;
	display.textContent = clockEnteredCode.padEnd(4, "－");
}

function checkClockLockCode() {
	if (clockEnteredCode.length !== 4) return;
	if (checkSolution(clockEnteredCode)) {
		$("#clock-answer-status").text(getPuzzleSuccessText());
		$("#clock-keypad button").prop("disabled", true);
		playButtonClickSound();
		showExciting();
	} else {
		$("#clock-answer-status").text("비밀번호가 맞지 않아요. 시계 숫자를 다시 살펴보세요.");
		clockEnteredCode = "";
		renderClockLockDisplay();
	}
}

function clearClockDragPreview() {
	document.querySelectorAll(".clock-tile.is-dragging, .clock-tile.is-drop-target").forEach((tile) => {
		tile.classList.remove("is-dragging", "is-drop-target");
	});
	if (clockDragGhost) {
		clockDragGhost.remove();
		clockDragGhost = null;
	}
}

function getClockTileAtPoint(event) {
	const element = document.elementFromPoint(event.clientX, event.clientY);
	const tile = element && element.closest(".clock-tile");
	return tile && document.getElementById("clock-board").contains(tile) ? tile : null;
}

function startClockDrag(event) {
	if (!event.isPrimary || (event.pointerType === "mouse" && event.button !== 0)) return;
	const tile = event.target.closest(".clock-tile");
	if (!tile || getClockPuzzleState().solved) return;
	activeClockDrag = {
		slotIndex: Number(tile.dataset.slotIndex),
		pointerId: event.pointerId,
		startX: event.clientX,
		startY: event.clientY,
		pointerType: event.pointerType,
		tile,
		moved: false
	};
}

function moveClockDrag(event) {
	if (!activeClockDrag || event.pointerId !== activeClockDrag.pointerId) return;
	const distance = Math.hypot(event.clientX - activeClockDrag.startX, event.clientY - activeClockDrag.startY);
	if (distance >= 8 && !activeClockDrag.moved) {
		activeClockDrag.moved = true;
		activeClockDrag.tile.classList.add("is-dragging");
		clockDragGhost = activeClockDrag.tile.cloneNode(false);
		clockDragGhost.className = "clock-tile clock-tile--ghost";
		clockDragGhost.removeAttribute("data-slot-index");
		clockDragGhost.setAttribute("aria-hidden", "true");
		const rect = activeClockDrag.tile.getBoundingClientRect();
		clockDragGhost.style.width = `${rect.width}px`;
		clockDragGhost.style.height = `${rect.height}px`;
		document.body.appendChild(clockDragGhost);
	}
	if (!activeClockDrag.moved) return;
	const ghostOffsetY = activeClockDrag.pointerType === "touch"
		? -Math.max(48, activeClockDrag.tile.getBoundingClientRect().height * 0.85)
		: -12;
	clockDragGhost.style.transform = `translate3d(${event.clientX - clockDragGhost.offsetWidth / 2}px, ${event.clientY + ghostOffsetY}px, 0) scale(1.04)`;
	const targetTile = getClockTileAtPoint(event);
	document.querySelectorAll(".clock-tile.is-drop-target").forEach((tile) => tile.classList.remove("is-drop-target"));
	if (targetTile && Number(targetTile.dataset.slotIndex) !== activeClockDrag.slotIndex) {
		targetTile.classList.add("is-drop-target");
	}
}

function endClockDrag(event) {
	if (!activeClockDrag || event.pointerId !== activeClockDrag.pointerId) return;
	const drag = activeClockDrag;
	const targetTile = getClockTileAtPoint(event);
	activeClockDrag = null;
	clearClockDragPreview();
	if (!drag.moved) return;
	suppressClockClick = true;
	setTimeout(() => { suppressClockClick = false; }, 0);
	if (!targetTile) return;
	const targetSlot = Number(targetTile.dataset.slotIndex);
	if (targetSlot === drag.slotIndex) return;
	const state = getClockPuzzleState();
	if (state.solved) return;
	[state.tiles[drag.slotIndex], state.tiles[targetSlot]] = [state.tiles[targetSlot], state.tiles[drag.slotIndex]];
	selectedClockSlot = null;
	saveClockPuzzleState(state);
	renderClockPuzzle();
}

function cancelClockDrag() {
	activeClockDrag = null;
	clearClockDragPreview();
}

function selectClockTile(slotIndex) {
	const state = getClockPuzzleState();
	if (state.solved) return;
	const tiles = document.querySelectorAll(".clock-tile");
	if (selectedClockSlot === null) {
		selectedClockSlot = slotIndex;
		tiles[slotIndex].classList.add("is-selected");
		$("#clock-puzzle-status").text("바꿀 조각을 하나 더 눌러 주세요.");
		return;
	}
	if (selectedClockSlot === slotIndex) {
		tiles[slotIndex].classList.remove("is-selected");
		selectedClockSlot = null;
		$("#clock-puzzle-status").text("시계 그림을 완성해 주세요.");
		return;
	}
	[state.tiles[selectedClockSlot], state.tiles[slotIndex]] = [state.tiles[slotIndex], state.tiles[selectedClockSlot]];
	selectedClockSlot = null;
	saveClockPuzzleState(state);
	renderClockPuzzle();
}

$(document).ready(function() {
	if (!checkTestMode() && !isStagePreviewMode() && !checkUserPage()) return;
	document.getElementById("clock-board").addEventListener("pointerdown", startClockDrag);
	document.addEventListener("pointermove", moveClockDrag);
	document.addEventListener("pointerup", endClockDrag);
	document.addEventListener("pointercancel", cancelClockDrag);
	const clockKeypad = document.getElementById("clock-keypad");
	clockKeypad.addEventListener("click", function(event) {
		const key = event.target.closest(".clock-key");
		if (!key || !clockKeypad.contains(key) || key.disabled) return;
		if (key.dataset.digit !== undefined && clockEnteredCode.length < 4) {
			clockEnteredCode += key.dataset.digit;
		} else if (key.dataset.action === "backspace") {
			clockEnteredCode = clockEnteredCode.slice(0, -1);
		} else if (key.dataset.action === "clear") {
			clockEnteredCode = "";
		}
		renderClockLockDisplay();
		$("#clock-answer-status").text("");
		checkClockLockCode();
	});
	const lockModal = initLockModal({
		stage: 2,
		contentSelectors: ["#clock-answer-panel"],
		triggerAfter: "#clock-puzzle-game",
		triggerLabel: "자물쇠 풀기",
		modalTitle: "비밀번호 입력"
	});
	if (lockModal) {
		clockLockTrigger = lockModal.trigger;
		clockLockTrigger.hidden = true;
	}
	const puzzle = getPuzzleData(2);
	if (puzzle) $("#clock-title").html(puzzle.content);
	renderClockPuzzle();
});
