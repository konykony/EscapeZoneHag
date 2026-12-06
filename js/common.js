/**
 * 공통함수
 */

$(document).ready(function() {
	// 팝업 닫기 버튼 이벤트 연결
	$('#popup-close-btn').click(closePopup);
});

// URL 파라미터 값을 가져오는 함수
function getUrlParameter(name) {
	name = name.replace(/[\[]/, '\\[').replace(/[\]]/, '\\]');
	var regex = new RegExp('[\\?&]' + name + '=([^&#]*)');
	var results = regex.exec(location.search);
	return results === null ? '' : decodeURIComponent(results[1].replace(/\+/g, ' '));
}

// 현재 페이지 이름 확인 ex) pathNm = index.html
function isCurrentPage(pathNm) {
	// 현재 페이지의 전체 URL을 가져옵니다.
	const fullPath = window.location.href;

	//	// URL의 마지막 부분을 가져옵니다. (경로명)
	//	const pathName = window.location.pathname;
	//
	//	// URL 또는 경로명이 "index.html"로 끝나는지 확인합니다.
	//	return currentURL.endsWith(pathNm) || pathName === "/" || pathName === "/" + pathNm;

	const pageWithExtension = fullPath.substring(fullPath.lastIndexOf('/') + 1);
	console.log(pageWithExtension);
	if (pageWithExtension.replace(/#/g, '') == pathNm) {
		return true;
	} else {
		return false;
	}
}

// 저장된 참가자 진행 상태에 해당하는 페이지를 찾는다. 유효하지 않으면 null.
function getCurrentPlayerPage() {
	if (typeof puzzleData === "undefined" || !checkGameDataExists()) return null;
	if (puzzleData.gameId === "0505" && !isStagePreviewMode()) {
		migrate0505StageLayout();
		migrate0505StoryLayout();
	}
	const stage = getGameStage();
	const lastStage = getPuzzleDataLength();
	if (!Number.isInteger(stage) || stage < 0 || stage > lastStage + 1) return null;
	if (getEndTimeCookie() != null) return stage === lastStage + 1 ? "final.html" : null;
	if (stage === lastStage + 1) return null;
	if (stage !== 0 && (getStartTimeCookie() == null || isNaN(getStartTime().getTime()))) return null;
	if (puzzleData.gameId === "0505") {
		const pendingScene = getGameStorageValue('ez0505PendingScene');
		const expectedStage = { intro: 0, forest: 4, candy: 8, ending: lastStage }[pendingScene];
		if (pendingScene && stage === expectedStage) return 'storyScene.html?scene=' + pendingScene;
		if (pendingScene) removeGameStorageValue('ez0505PendingScene');
		if (stage === 0) {
			setGameStorageValue('ez0505PendingScene', 'intro');
			return 'storyScene.html?scene=intro';
		}
	}
	if (stage === 0) return 'prologue.html';
	const puzzle = getPuzzleData(stage);
	return puzzle && puzzle.stage === stage && puzzle.lock ? puzzle.lock : null;
}

// 현재 참가자 단계로 이동. 진행 정보가 잘못됐으면 공통 오류 페이지로 보낸다.
function goCurrentPage() {
	const page = getCurrentPlayerPage();
	if (page) location.replace(page);
	else goErrorPage();
}

// 다음 페이지로 이동
function goNextPage() {
	if (isStagePreviewMode()) {
		const nextStage = getGameStage() + 1;
		const nextPuzzle = getPuzzleData(nextStage);
		if (nextPuzzle != null) {
			if (get0505TestModeState()) set0505TestModeState(nextStage);
			location.href = nextPuzzle.lock + "?mode=preview&stage=" + nextStage;
		}
		return;
	}
	if (typeof puzzleData !== "undefined" && puzzleData.gameId === "0505") {
		const stage = getGameStage();
		const scene = {0: 'intro', 4: 'forest', 8: 'candy', 13: 'ending'}[stage];
		if (scene && !window.location.pathname.endsWith('/storyScene.html')) {
			setGameStorageValue('ez0505PendingScene', scene);
			location.href = 'storyScene.html?scene=' + scene;
			return;
		}
	}

	var currentStage = getGameStage();
	if (isCurrentPage("prologue.html") && currentStage == 0 && (isNaN(getStartTime()) || getStartTimeCookie() == null)) { // 프롤로그 페이지인 경우
		setStartTime(); // 시작시간 추가하기
	}
	var currentStage = getGameStage();
	var nextStage = currentStage + 1;
	var nextPuzzle = getPuzzleData(nextStage);
	if (nextStage > getPuzzleDataLength()) {// 마지막 퍼즐을 마친 경우
		location.href = "final.html"
		setEndTime();
	} else if (nextPuzzle != null) {
		setGameStage(nextStage);
		setStageStartTime(); // 스테이지 시작 시간 추가
		location.href = nextPuzzle.lock;
	}
}

function finish0505StoryScene() {
	removeGameStorageValue('ez0505PendingScene');
	if (getGameStage() === 0 && (isNaN(getStartTime()) || getStartTimeCookie() == null)) setStartTime();
	goNextPage();
}

// 신나는 이모티콘 보여주기 페이지로 이동
function goExcitingPage() {
	var currentStage = getGameStage();
	var nextStage = currentStage + 1;
	var nextPuzzle = getPuzzleData(nextStage);
	if (nextStage > getPuzzleDataLength()) {// 마지막 퍼즐을 마친 경우
		location.href = "final.html"
		setEndTime();
	} else if (nextPuzzle != null) {
		setGameStage(nextStage);
		location.href = "exciting.html";
	}
}

// 잘못된 접근 페이지
function goErrorPage() {
	location.href = "error.html";
}

// 내 기록 조회 페이지 주소 얻기
function getFinalPage() {
	return "";
}

// 프롤로그 페이지 주소 얻기
function getProloguePage() {
	return "prologue.html";
}

// 팝업 열기 함수
window.openPopup = function(title, content) {
	$('#popup-title').text(title || ''); // 제목과 내용 업데이트
	$('#popup-inner-content').html(content || '');
	$('#popup-overlay').fadeIn();// 팝업 표시
};

// 팝업 열기 함수
window.openPopupDynamic = function(title, nameInput, eventButton, resultMessage) {
	$('#popup-title').text(title || '알림');
	$('#popup-inner-content').empty().append(nameInput, eventButton, resultMessage);
	$('#popup-overlay').fadeIn();
};

// 팝업 닫기 함수
window.closePopup = function() {
	$('#popup-overlay').fadeOut();
};

// JSON 값을 변경하는 함수 (예시: 특정 hint의 isHint 값을 변경)
function changeHintValue(hintIndex, hintKey, newValue) {
	if (hintNumData.hint[hintIndex] && hintNumData.hint[hintIndex].hasOwnProperty(hintKey)) {
		hintNumData.hint[hintIndex][hintKey] = newValue;
		console.log("JSON 데이터 변경:", hintNumData);
	} else {
		console.error("해당하는 hint 또는 키를 찾을 수 없습니다.");
	}
}

// JSON을 기기 저장소에 저장하는 함수
function setJsonToStorage(storageKey, jsonData) {
	setGameStorageValue(storageKey, JSON.stringify(jsonData));
}

// 기기 저장소의 JSON을 객체로 변환하는 함수
function getJsonFromStorage(storageKey) {
	const storedJson = getGameStorageValue(storageKey);
	if (storedJson == null) return null;
	try {
		return JSON.parse(storedJson);
	} catch (error) {
		return null;
	}
}
// 힌트 데이터에서 index와 key로 값 가져오기
function getValueByIndexAndKey(jsonData, index, key) {

	// index가 유효한지 확인
	if (index >= 0 && index < jsonData.hint.length) {
		const hint = jsonData.hint[index];

		// key가 유효한지 확인
		if (hint.hasOwnProperty(key)) {
			return hint[key];  // 해당 key에 대한 값을 반환
		} else {
			console.log("Invalid key");
			return null;  // key가 없으면 null 반환
		}
	} else {
		console.log("Invalid index");
		return null;  // index가 범위 밖이면 null 반환
	}
}

// 힌트 사용 여부 초기값을 기기 저장소에 저장하기
function initHintUsed() {
	const hintArray = [];
	for (let i = 0; i < hintConData.hint.length; i++) {
		hintArray.push({
			"is1": "N",
			"is2": "N",
			"is3": "N",
		});
	}
	const hintNumData = {"hint" : hintArray};
	setJsonToStorage('ezHintData', hintNumData);
}

// 힌트 사용 여부를 기기 저장소에서 가져오기
function getHintUsed() {
	return getJsonFromStorage('ezHintData');
}

// 힌트 사용 여부를 변경 후 기기 저장소에 다시 저장
function setHintUsed(jsonData, index, key, obj) {
	if (jsonData.hint[index] && jsonData.hint[index].hasOwnProperty(key)) {
		jsonData.hint[index][key] = "Y";
		setJsonToStorage('ezHintData', jsonData);
		$(obj).prop('disabled', false).removeClass('is-locked is-available btn-outline-secondary').addClass('is-used btn-primary');
		console.log("JSON 데이터 변경:", jsonData);
	}
}

// 저장된 힌트 사용 여부에 따라 버튼 상태 표시
function setInitHintUsed() {
	var currentHintUsed = getHintUsed();
	const currentStage = getGameStage();
	currentHintUsed.hint.forEach(function(item, index) {
		console.log(`Item ${index + 1}:`);
		// 각 항목에서 1, 2, 3 키와 is1, is2, is3 값을 출력
		for (let i = 1; i <= 3; i++) {
			const hintKey = i.toString(); // '1', '2', '3'
			const isKey = 'is' + i;       // 'is1', 'is2', 'is3'

			if (item[isKey] == 'Y' && currentStage == index + 1) { // 힌트를 사용한 적이 있는 경우
				setHintBtnUsed(i);
			}

			// hint 값과 is 값 출력
			console.log(`  hint${hintKey}: ${item[hintKey]}, ${isKey}: ${item[isKey]}`);
		}
	});
}

// 사용 했던 버튼은 class 변경하기
function setHintBtnUsed(level) {
	$('.hint-area .hint-levels .btn').each(function() {
		if ($(this).attr('data-hint-level') == level) {
			$(this).prop('disabled', false).removeClass('is-locked is-available btn-outline-secondary').addClass('is-used btn-primary');
		}
		//        // 현재 버튼에 'btn' 클래스를 가지고 있는지 확인
		//        if ($(this).hasClass('btn-primary')) {
		//            console.log($(this).text() + " 버튼은 'btn' 클래스를 가지고 있습니다.");
		//        } else {
		//            console.log($(this).text() + " 버튼은 'btn' 클래스를 가지고 있지 않습니다.");
		//        }
	});
}

// 시간을 string형태로 가져오기
function timeToString(time) {
	const diffInHrs = Math.floor(time / (1000 * 60 * 60));
	const diffInMins = Math.floor((time % (1000 * 60 * 60)) / (1000 * 60));
	const diffInSecs = Math.floor((time % (1000 * 60)) / 1000);

	const formattedHrs = String(diffInHrs).padStart(2, '0');
	const formattedMins = String(diffInMins).padStart(2, '0');
	const formattedSecs = String(diffInSecs).padStart(2, '0');

	return `${formattedHrs}:${formattedMins}:${formattedSecs}`;
}

// 숫자형인지 확인
function isNumberStrict(value) {
  return typeof value === 'number' && !Number.isNaN(value);
}
