const CLOCK_PIECE_COUNT = 9;
const CLOCK_PIECE_PATTERN = /^P(0[1-9])$/;
let clockCollectionNavigating = false;

function getClockPuzzleStorageKey() {
	return isStagePreviewMode() ? "ezClockCollectTest" : "ezClockPuzzle";
}

function getClockCollectionState() {
	const saved = getJsonFromStorage(getClockPuzzleStorageKey());
	const collected = saved && Array.isArray(saved.collected) ? saved.collected : [];
	return {
		collected: [...new Set(collected.filter((piece) => Number.isInteger(piece) && piece >= 1 && piece <= CLOCK_PIECE_COUNT))],
		tiles: saved && Array.isArray(saved.tiles) ? saved.tiles : [],
		solved: saved && saved.solved === true
	};
}

function saveClockCollectionState(state) {
	setJsonToStorage(getClockPuzzleStorageKey(), state);
}

function setClockStatus(message) {
	$("#clock-status").text(message).addClass("is-visible");
}

function renderClockCollection() {
	const state = getClockCollectionState();
	const complete = state.collected.length === CLOCK_PIECE_COUNT;
	$("#clock-count").text(`모은 조각 ${state.collected.length} / ${CLOCK_PIECE_COUNT}`);
	const pieceList = $("#clock-piece-list").empty();
	for (let number = 1; number <= CLOCK_PIECE_COUNT; number++) {
		const collected = state.collected.includes(number);
		$("<li>", {
			class: `clock-piece${collected ? " is-collected" : ""}`,
			text: number,
			"aria-label": `${number}번 조각 ${collected ? "수집 완료" : "미수집"}`
		}).appendTo(pieceList);
	}
	$("#clock-next-stage").prop("hidden", isStagePreviewMode() || !complete);
	if (complete) {
		setClockStatus(getPuzzleSuccessText());
		if (!isStagePreviewMode() && getGameStage() === 1 && !clockCollectionNavigating) {
			clockCollectionNavigating = true;
			goNextPage();
		}
	}
}

function collectClockPiece(pieceCode) {
	const match = CLOCK_PIECE_PATTERN.exec(pieceCode);
	if (!match) return false;

	const pieceNumber = Number(match[1]);
	const state = getClockCollectionState();
	if (state.collected.includes(pieceNumber)) return false;

	state.collected.push(pieceNumber);
	state.collected.sort((left, right) => left - right);
	saveClockCollectionState(state);
	renderClockCollection();
	return true;
}

function showClockPieceResult(pieceCode) {
	const match = CLOCK_PIECE_PATTERN.exec(pieceCode);
	if (!match) return false;

	const isNewPiece = collectClockPiece(pieceCode);
	const pieceNumber = Number(match[1]);
	const state = getClockCollectionState();
	if (state.collected.length === CLOCK_PIECE_COUNT) {
		setClockStatus(getPuzzleSuccessText());
	} else if (isNewPiece) {
		setClockStatus(`시계 조각 ${pieceNumber}번을 모았어요! ${state.collected.length}개를 모았어요.`);
	} else {
		setClockStatus(`시계 조각 ${pieceNumber}번은 이미 모았어요. 현재 ${state.collected.length}개를 모았어요.`);
	}
	return true;
}

function handleClockPieceLink() {
	const params = new URLSearchParams(window.location.search);
	const pieceCode = params.get("piece");
	if (pieceCode === null) return;

	const pieceMatch = CLOCK_PIECE_PATTERN.exec(pieceCode);
	if (!pieceMatch) {
		setClockStatus("올바르지 않은 시계 조각 링크입니다.");
		return;
	}

	showClockPieceResult(pieceCode);

	// Prevent refreshes or reopened links from processing the same piece again.
	const isPreviewPieceLink = isStagePreviewMode();
	params.delete("piece");
	if (isPreviewPieceLink) {
		params.set("mode", "preview");
		params.set("stage", "1");
	}
	const remainingQuery = params.toString();
	const cleanUrl = `${window.location.pathname}${remainingQuery ? `?${remainingQuery}` : ""}${window.location.hash}`;
	window.history.replaceState(null, "", cleanUrl);
}

$(document).ready(function() {
	const puzzle = getPuzzleData(1);
	if (puzzle) $("#clock-story").html(puzzle.content);
	$("#clock-next-stage").on("click", goNextPage);
	renderClockCollection();
	handleClockPieceLink();
	window.addEventListener("storage", (event) => {
		if (event.key === getClockPuzzleStorageKey()) renderClockCollection();
	});
});
