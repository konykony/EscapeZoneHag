const CLOCK_PIECE_COUNT = 9;
const CLOCK_PIECE_PATTERN = /^P(0[1-9])$/;
let clockCameraStream = null;
let clockQrCanvas = null;
let clockQrContext = null;
let clockScanTimer = null;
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

function setClockScannerStatus(message) {
	const status = document.getElementById("clock-scanner-status");
	if (status && status.textContent !== message) status.textContent = message;
}

function showClockCameraFallback(message) {
	const instruction = "브라우저에서 카메라 권한을 허용하고 QR 코드를 화면 안에 맞춰 다시 시도해 주세요.";
	const fallbackText = message ? `${message} ${instruction}` : instruction;
	$(".clock-camera-fallback").text(fallbackText).prop("hidden", false);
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

function getClockPieceCodeFromQr(value) {
	const qrValue = String(value || "").trim();
	if (CLOCK_PIECE_PATTERN.test(qrValue)) return qrValue;

	try {
		const pieceCode = new URL(qrValue, window.location.href).searchParams.get("piece");
		return pieceCode && CLOCK_PIECE_PATTERN.test(pieceCode) ? pieceCode : null;
	} catch (error) {
		return null;
	}
}

function stopClockCamera() {
	if (clockScanTimer !== null) {
		window.clearTimeout(clockScanTimer);
		clockScanTimer = null;
	}
	if (clockCameraStream) {
		clockCameraStream.getTracks().forEach((track) => track.stop());
		clockCameraStream = null;
	}
	const video = document.getElementById("clock-camera-video");
	if (video) video.srcObject = null;
	$("#clock-scanner").prop("hidden", true);
	$("body").removeClass("clock-scanner-open");
	$("#clock-camera-button").prop("disabled", false).attr("aria-expanded", "false").find("span").text("QR 스캔");
}

function scanClockCameraFrame() {
	if (!clockCameraStream || !clockQrCanvas || !clockQrContext) return;

	try {
		const video = document.getElementById("clock-camera-video");
		if (video.readyState >= HTMLMediaElement.HAVE_CURRENT_DATA && video.videoWidth > 0 && video.videoHeight > 0) {
			const scale = Math.min(1, 960 / Math.max(video.videoWidth, video.videoHeight));
			const width = Math.max(1, Math.round(video.videoWidth * scale));
			const height = Math.max(1, Math.round(video.videoHeight * scale));
			if (clockQrCanvas.width !== width || clockQrCanvas.height !== height) {
				clockQrCanvas.width = width;
				clockQrCanvas.height = height;
			}
			clockQrContext.drawImage(video, 0, 0, width, height);
			const frame = clockQrContext.getImageData(0, 0, width, height);
			const detection = window.jsQR(frame.data, width, height, { inversionAttempts: "attemptBoth" });
			if (detection) {
				const pieceCode = getClockPieceCodeFromQr(detection.data);
				if (pieceCode) {
					stopClockCamera();
					showClockPieceResult(pieceCode);
					return;
				}
				setClockScannerStatus("QR은 읽었지만 시계 조각 코드가 아니에요.");
			}
		}
	} catch (error) {
		stopClockCamera();
		showClockCameraFallback("카메라 화면에서 QR을 처리하지 못했어요.");
		return;
	}

	if (clockCameraStream) clockScanTimer = window.setTimeout(scanClockCameraFrame, 250);
}

async function startClockCamera() {
	$("#clock-status").removeClass("is-visible").empty();
	$(".clock-camera-fallback").prop("hidden", true);
	setClockScannerStatus("QR 코드를 화면 가운데에 맞춰 주세요.");
	if (!window.isSecureContext || !navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
		showClockCameraFallback("이 환경에서는 브라우저 카메라를 실행할 수 없습니다.");
		return;
	}
	if (typeof window.jsQR !== "function") {
		showClockCameraFallback("QR 해독기를 불러오지 못했습니다.");
		return;
	}

	$("#clock-camera-button").prop("disabled", true);
	try {
		clockQrCanvas = document.createElement("canvas");
		clockQrContext = clockQrCanvas.getContext("2d", { willReadFrequently: true });
		if (!clockQrContext) throw new Error("QR 스캔 화면을 준비하지 못했습니다.");
		clockCameraStream = await navigator.mediaDevices.getUserMedia({
			video: { facingMode: { ideal: "environment" } },
			audio: false
		});
		const video = document.getElementById("clock-camera-video");
		video.srcObject = clockCameraStream;
		$("#clock-scanner").prop("hidden", false);
		$("body").addClass("clock-scanner-open");
		$("#clock-camera-button").attr("aria-expanded", "true").find("span").text("QR 스캔 중");
		await video.play();
		document.getElementById("clock-camera-stop").focus();
		scanClockCameraFrame();
	} catch (error) {
		stopClockCamera();
		const message = error && error.name === "NotAllowedError"
			? "카메라 권한이 없어 브라우저 카메라를 실행할 수 없습니다."
			: error && error.name === "NotFoundError"
				? "사용할 수 있는 카메라를 찾지 못했습니다."
				: "브라우저 카메라를 실행할 수 없습니다.";
		showClockCameraFallback(message);
	}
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
	$("#clock-camera-button").on("click", startClockCamera);
	$("#clock-camera-stop").on("click", function() {
		stopClockCamera();
		$("#clock-camera-button").trigger("focus");
	});
	$(document).on("keydown.clockScanner", (event) => {
		if (!clockCameraStream) return;
		if (event.key === "Escape") {
			stopClockCamera();
			$("#clock-camera-button").trigger("focus");
		} else if (event.key === "Tab") {
			event.preventDefault();
			$("#clock-camera-stop").trigger("focus");
		}
	});
	renderClockCollection();
	handleClockPieceLink();
	window.addEventListener("pagehide", stopClockCamera);
	window.addEventListener("storage", (event) => {
		if (event.key === getClockPuzzleStorageKey()) renderClockCollection();
	});
});
