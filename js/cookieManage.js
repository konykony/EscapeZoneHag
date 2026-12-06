/**
 * 기기 저장 데이터 관리
 */

const expiresDay = 7; // 기기 저장 데이터 만료일
let PASS_WORD = "konny";

const GAME_STORAGE_TTL = expiresDay * 24 * 60 * 60 * 1000;
const GAME_STORAGE_KEY_PATTERN = /^ez(?:UserName|GameStage|StartTime|EndTime|HintData|GameName|Stage\d+StartTime|ClockPuzzle|ClockCollect|0505StageMapV2|0505StoryMapV3|0505PendingScene)(?:Test)?$|^ez0505TestMode$/;
const GAME_TEST_STORAGE_KEY_PATTERN = /^ez(?:UserName|GameStage|StartTime|EndTime|HintData|GameName|Stage\d+StartTime|ClockPuzzle|ClockCollect|0505StageMapV2|0505StoryMapV3)Test$/;

function resolveGameStorageKey(key) {
	if (key === 'ez0505TestMode' || GAME_TEST_STORAGE_KEY_PATTERN.test(key)) return key;
	if (isStagePreviewMode() && /^ez(?:UserName|GameStage|StartTime|EndTime|HintData|GameName|Stage\d+StartTime|ClockPuzzle|ClockCollect|0505StageMapV2|0505StoryMapV3)$/.test(key)) {
		return key + 'Test';
	}
	return key;
}

function isGameStorageKey(key) {
	return GAME_STORAGE_KEY_PATTERN.test(key);
}

function setGameStorageValue(key, value) {
	try {
		localStorage.setItem(resolveGameStorageKey(key), JSON.stringify({
			value: String(value),
			expiresAt: Date.now() + GAME_STORAGE_TTL
		}));
		return true;
	} catch (error) {
		console.error("게임 데이터를 기기에 저장하지 못했습니다.", error);
		return false;
	}
}

function getGameStorageValue(key) {
	try {
		const storedValue = localStorage.getItem(resolveGameStorageKey(key));
		if (storedValue == null) return null;

		const entry = JSON.parse(storedValue);
		if (!entry || typeof entry.expiresAt !== "number" || !Object.prototype.hasOwnProperty.call(entry, "value")) {
			localStorage.removeItem(resolveGameStorageKey(key));
			return null;
		}
		if (Date.now() >= entry.expiresAt) {
			localStorage.removeItem(resolveGameStorageKey(key));
			return null;
		}
		return entry.value;
	} catch (error) {
		console.error("기기에 저장된 게임 데이터를 읽지 못했습니다.", error);
		return null;
	}
}

function removeGameStorageValue(key) {
	try {
		localStorage.removeItem(resolveGameStorageKey(key));
	} catch (error) {
		console.error("기기에 저장된 게임 데이터를 삭제하지 못했습니다.", error);
	}
}

function cleanupExpiredGameData() {
	if (isStagePreviewMode()) return;
	try {
		for (let index = localStorage.length - 1; index >= 0; index--) {
			const key = localStorage.key(index);
			if (key && isGameStorageKey(key)) {
				getGameStorageValue(key);
			}
		}
	} catch (error) {
		console.error("만료된 게임 데이터를 정리하지 못했습니다.", error);
	}
}

function migrateLegacyCookies() {
	if (isStagePreviewMode()) return;
	const pathSeparator = window.location.pathname.lastIndexOf("/");
	const cookiePath = pathSeparator > 0 ? window.location.pathname.slice(0, pathSeparator) : "/";
	const cookieDomain = window.location.hostname;

	(document.cookie || "").split(";").forEach(function(cookie) {
		const separatorIndex = cookie.indexOf("=");
		if (separatorIndex < 0) return;

		const key = cookie.slice(0, separatorIndex).trim();
		if (!isGameStorageKey(key)) return;

		const encodedValue = cookie.slice(separatorIndex + 1).trim();
		let value = encodedValue;
		try {
			value = decodeURIComponent(encodedValue);
		} catch (error) {
			// Keep the raw value if an older cookie contains invalid URI encoding.
		}

		// Hint JSON was URI-encoded before being written to the old cookie.
		if (key === "ezHintData") {
			try {
				JSON.parse(value);
			} catch (error) {
				try {
					value = decodeURIComponent(value);
				} catch (decodeError) {
					// Leave malformed legacy hint data for the normal JSON fallback.
				}
			}
		}

		const saved = getGameStorageValue(key) !== null || setGameStorageValue(key, value);
		if (saved) {
			const removalCookie = key + "=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=" + cookiePath + "; SameSite=Lax";
			document.cookie = removalCookie;
			if (cookieDomain) document.cookie = removalCookie + "; domain=" + cookieDomain;
		}
	});
}

migrateLegacyCookies();
cleanupExpiredGameData();

// 게임 저장 데이터 초기화
function initGameDataClear(password){
	if(password == PASS_WORD){
		try {
			for (let index = localStorage.length - 1; index >= 0; index--) {
				const key = localStorage.key(index);
				if (key && isGameStorageKey(key)) {
					removeGameStorageValue(key);
				}
			}
		} catch (error) {
			console.error("게임 저장 데이터를 초기화하지 못했습니다.", error);
			return false;
		}
		return true;
	}else{
		return false;
	}
}

// 기존 진행 데이터가 있는지 확인
function checkGameDataExists(){
	if(getGameStorageValue('ezUserName') != null && getGameStorageValue('ezGameStage') != null){
		return true;
	}else{
		return false;
	}
}

// 사용자 이름 저장
function setUserName(name){
	setGameStorageValue('ezUserName', name);
}

// 저장된 사용자 이름 가져오기
function getUserName(){
	return getGameStorageValue('ezUserName');
}

// 게임 단계 저장
function setGameStage(index){
	setGameStorageValue('ezGameStage', index);
}

function get0505TestModeState(){
	const rawState = getGameStorageValue('ez0505TestMode');
	if(rawState == null) return null;
	try {
		const state = JSON.parse(rawState);
		if(!state || !Number.isInteger(state.stage) || state.stage < 1 || state.stage > 13 || !Number.isFinite(state.expiresAt) || Date.now() >= state.expiresAt){
			removeGameStorageValue('ez0505TestMode');
			return null;
		}
		return state;
	} catch(error) {
		removeGameStorageValue('ez0505TestMode');
		return null;
	}
}

function set0505TestModeState(stage){
	if(!Number.isInteger(stage) || stage < 1 || stage > 13) return false;
	return setGameStorageValue('ez0505TestMode', JSON.stringify({ stage: stage, expiresAt: Date.now() + 60 * 60 * 1000 }));
}

function clear0505TestModeState(){
	removeGameStorageValue('ez0505TestMode');
}

function clear0505TestData(){
	try {
		for (let index = localStorage.length - 1; index >= 0; index--) {
			const key = localStorage.key(index);
			if (key && (GAME_TEST_STORAGE_KEY_PATTERN.test(key) || key === 'ez0505TestMode')) {
				localStorage.removeItem(key);
			}
		}
	} catch (error) {
		console.error('테스트 데이터를 삭제하지 못했습니다.', error);
		return false;
	}
	return true;
}

function isStagePreviewMode(){
	const params = new URLSearchParams(window.location.search);
	const stage = Number(params.get('stage'));
	if(params.get('mode') === 'preview' && Number.isInteger(stage) && stage >= 1 && stage <= 13) return true;
	return params.has('piece') && get0505TestModeState() !== null;
}

// 저장된 게임 단계 가져오기
function getGameStage(){
	const params = new URLSearchParams(window.location.search);
	const previewStage = Number(params.get('stage'));
	if(params.get('mode') === 'preview' && Number.isInteger(previewStage) && previewStage >= 1 && previewStage <= 13){
		return previewStage;
	}
	const testModeState = get0505TestModeState();
	if(testModeState && params.has('piece')) return 1;
	return parseInt(getGameStorageValue('ezGameStage'));
}

// 0505's former stage 3-12 progress shifts forward when the clock puzzle is inserted.
function migrate0505StageLayout(){
	const markerKey = 'ez0505StageMapV2';
	if(getGameStorageValue(markerKey) != null) return;

	try {
		const rawStage = localStorage.getItem('ezGameStage');
		const storedStage = getGameStorageValue('ezGameStage');
		const stageNumber = parseInt(storedStage);
		if(rawStage != null && Number.isInteger(stageNumber) && stageNumber >= 3 && stageNumber <= 12){
			const stageEntry = JSON.parse(rawStage);
			stageEntry.value = String(stageNumber + 1);
			localStorage.setItem('ezGameStage', JSON.stringify(stageEntry));
		}

		for(let stage = 12; stage >= 3; stage--){
			const oldKey = 'ezStage' + stage + 'StartTime';
			const newKey = 'ezStage' + (stage + 1) + 'StartTime';
			const oldValue = localStorage.getItem(oldKey);
			if(oldValue != null){
				localStorage.setItem(newKey, oldValue);
				localStorage.removeItem(oldKey);
			}
		}
		setGameStorageValue(markerKey, '1');
	} catch(error) {
		console.error('0505 진행 상태 번호를 옮기지 못했습니다.', error);
	}
}

// Keep existing progress when clock collection, clock puzzle, and portrait change order.
function migrate0505StoryLayout(){
	if(isStagePreviewMode() || getGameStorageValue('ez0505StoryMapV3') != null) return;

	try {
		const oldStage = parseInt(getGameStorageValue('ezGameStage'));
		const oldHintData = getJsonFromStorage('ezHintData');
		if(oldHintData && Array.isArray(oldHintData.hint) && oldHintData.hint.length >= 3){
			oldHintData.hint = [
				oldHintData.hint[1],
				oldHintData.hint[2],
				oldHintData.hint[0],
				...oldHintData.hint.slice(3)
			];
			setJsonToStorage('ezHintData', oldHintData);
		}

		for(let stage = 1; stage <= 3; stage++){
			removeGameStorageValue('ezStage' + stage + 'StartTime');
		}
		if(oldStage === 2) setGameStage(1);
		if(oldStage === 3) setGameStage(2);
		setGameStorageValue('ez0505StoryMapV3', '1');
	} catch(error) {
		console.error('0505 새 문제 순서로 진행 상태를 옮기지 못했습니다.', error);
	}
}

// 게임 시작 시간 저장
function setStartTime(){
	setGameStorageValue('ezStartTime', new Date());
}

// 저장된 게임 시작 시간을 Date로 가져오기
function getStartTime(){
	const cookie = getStartTimeCookie();
	return new Date(cookie); 
}

// 저장된 게임 시작 시간 문자열 가져오기
function getStartTimeCookie(){
return getGameStorageValue('ezStartTime');
}

// 게임 종료 시간 저장
function setEndTime(){
	if(getEndTimeCookie() == null){
		setGameStorageValue('ezEndTime', new Date());

		var currentStage = getGameStage();
		var nextStage = currentStage + 1;
		setGameStage(nextStage);
	}
}

// 저장된 게임 종료 시간을 Date로 가져오기
function getEndTime(){
const cookie = getEndTimeCookie();
	return new Date(cookie); 
}

// 저장된 게임 종료 시간 문자열 가져오기
function getEndTimeCookie(){
	return getGameStorageValue('ezEndTime');
}

// 단계 시작 시간 저장
function setStageStartTime(){
	if(getStageStartTimeCookie() == null){
		setStageStartTimeCookie();
	}
}
// 단계 시작 시간 저장
function setStageStartTimeCookie(){
	var currentStage = getGameStage();
	setGameStorageValue('ezStage' + currentStage + 'StartTime', new Date());
}

// 저장된 단계 시작 시간을 Date로 가져오기
function getStageStartTime(){
const cookie = getStageStartTimeCookie();
	return new Date(cookie); 
}

// 저장된 단계 시작 시간 문자열 가져오기
function getStageStartTimeCookie(){
	var currentStage = getGameStage();
	return getGameStorageValue('ezStage' + currentStage + 'StartTime');
}

// 게임 이름 저장
function setGameName(name){
	setGameStorageValue('ezGameName', name);
}

// 저장된 게임 이름 가져오기
function getGameName(){
	return getGameStorageValue('ezGameName');
}
