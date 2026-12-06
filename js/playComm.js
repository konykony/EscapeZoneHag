let startTime = Date.now(); // 페이지 로드 시 시작 시간 기록

$(document).ready(function() {
	if(!checkTestMode()){ // 테스트모드가 아닌 경우
		const stagePreview = isStagePreviewMode();
		if(!stagePreview){
			if(puzzleData.gameId === '0505'){
				migrate0505StageLayout();
				migrate0505StoryLayout();
			}
			if (!checkUserPage()) return; // 저장된 현재 문제로 이동하거나 오류 페이지 표시
		}
		setPuzzleImg();
		if(stagePreview){
			initStagePreviewControls();
		}else{
			initHeader();
			initFooter();
			setInitHintUsed();
			initExciting();
		}
		// setJsonDataScript(function(){ // 스크립트가 로드 된 후 실행
		// });
	}else{ // 테스트모드 인 경우
		$('body').addClass('lock-test-mode');
		$('#beforeButton').each(function(){
			this.textContent = '이전';
			this.setAttribute('aria-label', '이전');
			this.setAttribute('title', '이전');
			this.classList.add('lock-test-back');
		});
		$('header').hide();
		$('footer').hide();
	}
});


function appendScripts(scriptSrc, callback){
	var script = document.createElement('script');
	script.src = scriptSrc;
	script.type = 'text/javascript';
	script.async = true;  // 비동기적으로 로드

	// 문서의 <head> 태그에 <script> 태그를 추가
	document.head.appendChild(script);

	// 로드가 완료된 후 실행할 작업
	script.onload = function() {
		console.log(scriptSrc + '가 로드되었습니다!');
		callback();
	};

	// 오류 발생 시 실행할 작업
	script.onerror = function() {
		console.error(scriptSrc + ' 스크립트를 로드하는 중 오류가 발생했습니다.');
	};
}

// jsonData script 추가하기
function setJsonDataScript(callback){
	// URL 파라미터에서 'script' 값을 읽어옵니다.
    var urlParams = new URLSearchParams(window.location.search);
    var scriptParam = urlParams.get('script');  // 예: ?script=0505

    // 기본적으로 로드할 스크립트 경로 설정
    var scriptPath = '';

    // URL 파라미터 값에 따라 로드할 스크립트를 결정
    if (scriptParam === 'hansel') {
        scriptPath = '../../js/jsonData/hansel.js';
    } else if (scriptParam === '0605') {
        scriptPath = '../../js/jsonData/0605.js';
    } else if (scriptParam === '0705') {
        scriptPath = '../../js/jsonData/0705.js';
    } else {
        scriptPath = '../../js/jsonData/hansel.js';  // 기본 스크립트 경로
    }
    
	appendScripts(scriptPath, callback);
}

// 정답 입력창에 포커스가 있으면 footer 숨기기
function setInitInput(){
	const $inputElement = $('.answer-input-group input:text, .answer-input-group textarea'); // 텍스트 입력창과 텍스트 영역 모두 선택
	const $footerElement = $('footer'); // 푸터 태그 선택 (ID나 클래스로 특정할 수도 있습니다.)

	// 입력창에 포커스가 들어왔을 때
	$inputElement.on('focus', function() {
		$footerElement.hide(); // 푸터를 숨깁니다.
	});

	// 입력창에서 포커스가 벗어났을 때
	$inputElement.on('blur', function() {
		$footerElement.show(); // 푸터를 다시 표시합니다.
	});
}


// 스테이지 정보 세팅
function setUserStageInfo(){
	const currentStage = getGameStage();
	$('#stageNum').text(currentStage + "번 문제");
}

// // QR코드 숨겨진 장소
// function setHiddenPlace(){
// //	$('#hiddenPlace').text(getHiddenPlace());
// 	const puzzle = getCurrentPuzzleData();
// 	$('#hiddenPlace').text(puzzle.hiddenPlace);
// }

// 퍼즐 이미지
function setPuzzleImg(){
	const puzzle = getCurrentPuzzleData();
	if(puzzleData.gameId === "0505"){
		const image = document.getElementById("puzzleImg");
		const content = document.getElementById("puzzleContent");
		if(image && content && image.parentNode === content.parentNode){
			image.parentNode.insertBefore(content, image);
		}
	}
	if(puzzle.imgUrl != ""){
		$("#puzzleImg").attr("src", puzzle.imgUrl);
	}else{
		$("#puzzleImg").hide();
	}
	if(puzzle.content != ""){
		$("#puzzleContent").html(puzzle.content);
	}else{
		$("#puzzleContent").hide();
	}
//	$('#hiddenPlace').text(getHiddenPlace());
}

// 시계 화면 업데이트
function updateDisplayTime() {
    const currentTime = Date.now() - startTime;
    $("#display").text(timeToString(currentTime));
}

// 힌트 보기
function showHint(hintLevel, obj) {
//	if($(obj).hasClass('btn-primary')){ // 이미 사용한 버튼은 팝업 안 띄우기
//		return;
//	}
	var currentStage = getGameStage();
	// 팝업 내용 동적 생성 및 추가
	const contentWrapper = $('<div>').attr('id', 'content-wrapper'); // 추가된 wrapper div

	const content = $('<p>' + hintLevel  + '단계의 코드번호를 입력하세요</p>');
    const inputContainer = $('<div>').attr('id', 'input-container').attr('class', 'input-group w-100 m-0');
    const nameInput = $('<input>').attr({
        type: 'text',
        id: 'hint-code-input',
        class: 'form-control',
        placeholder: '힌트코드를 입력하세요'
    });
	
    // 확인 버튼 클릭시
 	function executeEvent() {
        const inputHintCode = $('#hint-code-input').val().replace(/-/g, '');
		var currentHintUsed = getHintUsed();
//		var hintVal = getValueByIndexAndKey(currentHintUsed, currentStage-1, 'code' + hintLevel);
		var hintVal = getValueByIndexAndKey(hintConData, currentStage-1, 'code' + hintLevel);
		var hintContent = getValueByIndexAndKey(hintConData, currentStage-1, 'hint' + hintLevel);
        if (inputHintCode == hintVal) {
//        	initCookieClear(adminPass);
			$('#hintcode-message').html(hintContent);
			$('#popup-title').text(hintLevel + '단계 힌트 조회');
			$('#content-wrapper p').remove();
			$('#input-container').remove();
			setHintUsed(currentHintUsed, currentStage-1,'is' + hintLevel, obj);
//			closePopup();
        } else if(inputHintCode != hintVal){
        	$('#hintcode-message').text('잘못된 힌트코드입니다.');
        } else {
            $('#hintcode-message').text('힌트코드를 입력해주세요.');
        }
    }
    const eventButton = $('<button>').attr('id', 'event-button').attr('class','btn btn-primary ms-2').html('<i class="bi bi-check-lg me-1" aria-hidden="true"></i><span>확인</span>').click(executeEvent);
    const resultMessage = $('<div id="hintcode-message"></div>');

    inputContainer.append(nameInput, eventButton);
    contentWrapper.append(content, inputContainer, resultMessage); // inputContainer를 contentWrapper에 추가
    openPopupDynamic("힌트코드 입력", contentWrapper);
}

// 열어 본 적 있는 힌트 보기
function showExistHint(hintLevel){
	const hintContent = getValueByIndexAndKey(hintConData, getGameStage()-1, 'hint' + hintLevel);
	openPopup(`${hintLevel}단계 힌트 조회`, $('<p>').html(hintContent || '이 단계의 힌트가 없습니다.'));
}

// 현재 페이지 확인
function checkUserPage() {
	if (checkTestMode() || isStagePreviewMode()) return true;
	const page = getCurrentPlayerPage();
	if (!page) {
		goErrorPage();
		return false;
	}
	const target = new URL(page, location.href);
	if (getGameStage() === 1 && page === 'clockCollect.html'
		&& location.pathname === target.pathname && new URLSearchParams(location.search).has('piece')) return true;
	if (location.pathname !== target.pathname || location.search !== target.search) {
		location.replace(target.href);
		return false;
	}
	return true;
}

// 페이지 테스트 인지 확인
function checkTestMode(){
	const params = new URLSearchParams(window.location.search);
    const mode = params.get("mode");
	// const mode = $('#testMode').attr('data-param-value');
	if(mode != null && mode == "test"){
		return true;
	}else{
		return false;
	}
}

function initStagePreviewControls(){
	if (!isStagePreviewMode()) return;
	if(document.getElementById('stage-preview-toolbar')) return;
	const style = document.createElement('style');
	style.textContent = `
		body.stage-preview-mode { padding-top: 54px; }
		#stage-preview-toolbar { position: fixed; z-index: 1090; inset: 0 0 auto; min-height: 48px; display: flex; align-items: center; justify-content: space-between; gap: 12px; padding: 6px 14px; color: var(--game-cream, #fdf4e8); background: var(--game-forest, #313927); box-shadow: 0 2px 8px rgb(49 57 39 / 22%); }
		#stage-preview-toolbar span { font-size: .95rem; font-weight: 700; }
		#stage-preview-toolbar a { white-space: nowrap; }
	`;
	document.head.appendChild(style);
	document.body.classList.add('stage-preview-mode');
	const toolbar = document.createElement('div');
	toolbar.id = 'stage-preview-toolbar';
	toolbar.innerHTML = `<span>${getGameStage()}번 문제 미리보기</span><a class="btn btn-sm btn-light" href="../test/0505-stage-test.html"><i class="bi bi-list me-1" aria-hidden="true"></i>테스트 목록</a>`;
	document.body.prepend(toolbar);
	toolbar.querySelector('a').addEventListener('click', clear0505TestModeState);
	ensurePreviewPopup();

	const previewFooter = document.querySelector('footer');
	if(!previewFooter) return;
	previewFooter.innerHTML = createHintAreaHtml();
	const hintButtons = [...previewFooter.querySelectorAll('.hint-level-button')];
	let nextHintLevel = 1;
	hintButtons.forEach(button => {
		const hintLevel = Number(button.dataset.hintLevel);
		const isAvailable = hintLevel === nextHintLevel;
		button.disabled = !isAvailable;
		button.classList.toggle('is-locked', !isAvailable);
		button.classList.toggle('is-available', isAvailable);
		button.addEventListener('click', () => {
			if (button.disabled || hintLevel > nextHintLevel) return;
			showExistHint(hintLevel);
			button.classList.remove('is-available', 'btn-outline-secondary');
			button.classList.add('is-used', 'btn-primary');
			if (hintLevel === nextHintLevel && nextHintLevel < hintButtons.length) {
				nextHintLevel++;
				const nextButton = hintButtons[nextHintLevel - 1];
				nextButton.disabled = false;
				nextButton.classList.remove('is-locked');
				nextButton.classList.add('is-available');
			}
		});
	});
}

function ensurePreviewPopup(){
	if(document.getElementById('popup-overlay')) return;
	const overlay = document.createElement('div');
	overlay.id = 'popup-overlay';
	overlay.innerHTML = '<div id="popup-content"><button id="popup-close-btn" class="close-button" type="button" aria-label="닫기" title="닫기"><i class="bi bi-x-lg" aria-hidden="true"></i></button><h4 id="popup-title"></h4><hr><div id="popup-inner-content"></div></div>';
	document.body.appendChild(overlay);
	overlay.querySelector('#popup-close-btn').addEventListener('click', closePopup);
	overlay.addEventListener('click', event => {
		if(event.target === overlay) closePopup();
	});
}

function initLockModal(options){
	if(checkTestMode()) return;
	if(!options || !Array.isArray(options.contentSelectors)) return;
	const lockElements = options.contentSelectors
		.map(selector => document.querySelector(selector))
		.filter(element => element);
	const triggerAnchor = document.querySelector(options.triggerAfter || '#puzzle-contents');
	if(lockElements.length === 0 || !triggerAnchor) return;

	const modalId = `lock-modal-${options.stage || getGameStage()}`;
	if(document.getElementById(modalId)) return;

	const trigger = document.createElement('button');
	trigger.type = 'button';
	trigger.className = 'lock-modal-trigger';
	trigger.innerHTML = '<i class="bi bi-lock" aria-hidden="true"></i><span></span>';
	trigger.querySelector('span').textContent = options.triggerLabel || '자물쇠 풀기';
	trigger.setAttribute('aria-haspopup', 'dialog');
	trigger.setAttribute('aria-controls', modalId);
	triggerAnchor.insertAdjacentElement('afterend', trigger);

	const dialog = document.createElement('dialog');
	dialog.id = modalId;
	dialog.className = 'lock-modal';
	dialog.setAttribute('aria-labelledby', `${modalId}-title`);
	dialog.innerHTML = `<div class="lock-modal__header"><h2 class="lock-modal__title" id="${modalId}-title"></h2><button class="lock-modal__close" type="button" aria-label="닫기" title="닫기"><i class="bi bi-x-lg" aria-hidden="true"></i></button></div><div class="lock-modal__body"></div>`;
	dialog.querySelector('.lock-modal__title').textContent = options.modalTitle || '자물쇠';
	const modalBody = dialog.querySelector('.lock-modal__body');
	lockElements.forEach(element => modalBody.appendChild(element));
	document.body.appendChild(dialog);

	const closeButton = dialog.querySelector('.lock-modal__close');
	trigger.addEventListener('click', () => {
		if(typeof dialog.showModal === 'function') {
			dialog.showModal();
			document.body.classList.add('lock-modal-open');
		}
	});
	closeButton.addEventListener('click', () => dialog.close());
	dialog.addEventListener('click', event => {
		if(event.target === dialog) dialog.close();
	});
	dialog.addEventListener('close', () => {
		document.body.classList.remove('lock-modal-open');
		trigger.focus();
	});
	if(isStagePreviewMode() || checkTestMode()) document.body.classList.add('lock-modal-preview');
	window.closePuzzleLockModal = () => {
		if(dialog.open) dialog.close();
	};
	return { trigger, dialog };
}

// 자물쇠 버튼 클릭하면 소리 재생
function playButtonClickSound(){
	var audio = new Audio('../../sound/mouse_click.mp3'); // 재생할 오디오 파일 경로를 지정합니다.

	// 2. 재생 시작
	audio.play().then(() => {
		// 재생이 성공적으로 시작되었을 때 실행할 코드 (선택 사항)
		console.log('오디오 재생 시작!');
	}).catch((error) => {
		// 재생이 실패했을 때 실행할 코드 (주로 자동 재생 정책 위반)
		console.error('오디오 재생 실패:', error);
		// 사용자에게 재생 버튼을 표시하거나, 오류 메시지를 보여줄 수 있습니다.
	});
}

function initExciting(){
	const excitingHtml = `
            <div id="div-exciting">
				<div id="image-container">
					<img id="random-image" src="" alt="랜덤 이미지">
				</div>
			</div>
        `;
	$("#exciting").append(excitingHtml);
}


const imageCount = 11;
var randomIndex = Math.floor(Math.random() * imageCount) + 1;

// 스테이지 끝나고 신나는 이미지 보여주기	
function showExciting(){
	if(checkTestMode() || isStagePreviewMode()) return;
	if (typeof puzzleData !== "undefined" && puzzleData.gameId === "0505") {
		setTimeout(() => {
			goNextPage();
		}, 2000);
		return;
	}
	setTimeout(() => {
		if(typeof window.closePuzzleLockModal === 'function') window.closePuzzleLockModal();
		$("#exciting").show();
		$("header").hide();
		$("main").hide();
		$("footer").hide();
		$("#div-exciting").css({
			"display" : "flex",
			"justify-content" : "center",
			"align-items" : "center",
			"min-height" : "100vh",
		});
		$("#div-exciting").show();
		showRandomImageAndRedirect();
	}, 1000);
}

function getRandomImageSource() {
	return "../../img/exciting/play_" + randomIndex + '.gif';
}

function getRandomSoundSource() {
	return "../../sound/sound_" + randomIndex + '.mp3';
}

function setSoundIndex() {
}

function showRandomImageAndRedirect() {
	var randomImageSrc = getRandomImageSource();
	$('#random-image').attr('src', randomImageSrc);
	var randomAudioSrc = getRandomSoundSource();
// 		$('#exciting-audio source')[0].attr('src', randomAudioSrc);
//         $('#exciting-audio')[0].play();
	
	var audio = new Audio(randomAudioSrc); // 재생할 오디오 파일 경로를 지정합니다.

 // 2. 재생 시작
	audio.play().then(() => {
	 // 재생이 성공적으로 시작되었을 때 실행할 코드 (선택 사항)
		console.log('오디오 재생 시작!');
   })
	.catch((error) => {
	 // 재생이 실패했을 때 실행할 코드 (주로 자동 재생 정책 위반)
		console.error('오디오 재생 실패:', error);
	 // 사용자에게 재생 버튼을 표시하거나, 오류 메시지를 보여줄 수 있습니다.
   });

	setTimeout(function() {
		if (!checkTestMode() && !isStagePreviewMode()) { // 실제 게임인 경우에만 다음 문제로 이동
			goNextPage();
		}
	}, 2000);
}

// fetch header load된 다음 실행
function initHeader(){
	if (document.querySelector('header .remaining-time-box')) return;
	const headerHtml = `
        <div class="remaining-time-box">
            <label class="timelabel">플레이 시간</label>
            <!-- <div class="time" id="display">00:00:00</div> -->
          <div class="time" id="display"></div>
        </div>
		<div class="progress game-progress mb-3">
                <div id="gameProgress" class="progress-bar" role="progressbar" style="width: 0%;" aria-valuenow="0" aria-valuemin="0" aria-valuemax="100">
                    0%
                </div>
            </div>
        <div id="stageNum" class="question-info"></div>
        <audio id="myAudio" style="display: none;">
          <source src="../../sound/unlock.mp3" type="audio/mpeg">
        </audio>
        <div id="popup-overlay">
            <div id="popup-content">
                <button id="popup-close-btn" class="close-button" type="button" aria-label="닫기" title="닫기"><i class="bi bi-x-lg" aria-hidden="true"></i></button>
                <h4 id="popup-title"></h4>
                <hr/>
                <div id="popup-inner-content"></div>
            </div>
        </div>
        `;
	$("header").append(headerHtml);
	initHeaderEvents();
}

// header event 실행
function initHeaderEvents(){
	setUserStageInfo();

	startTime = getStartTime(); // 페이지 로드 시 시작 시간 기록
	updateDisplayTime(); // 1초 딜레이 없애기
	setInterval(updateDisplayTime, 1000); // 1초 간격으로 업데이트

	updateProgress(); // 프로그래스바 업데이트
}

// fetch footer load된 다음 실행
function initFooter(){
	if (checkTestMode() || isStagePreviewMode()) return;
	if (document.querySelector('footer .hint-area')) return;
	$("footer").append(createHintAreaHtml());
	$('.hint-area .hint-level-button').prop('disabled', true).addClass('is-locked');
	initFooterEvents();
}

function createHintAreaHtml(){
	return `
		<div class="hint-area">
			<div class="hint-levels" role="group" aria-label="단계별 힌트">
				<button type="button" data-hint-level="1" class="btn btn-outline-secondary btn-sm hint-level-button"><span>1단계 힌트</span><span class="hint-progress" role="progressbar" aria-label="1단계 힌트 해제까지 진행" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0"><span class="hint-progress-fill"></span></span></button>
				<button type="button" data-hint-level="2" class="btn btn-outline-secondary btn-sm hint-level-button"><span>2단계 힌트</span><span class="hint-progress" role="progressbar" aria-label="2단계 힌트 해제까지 진행" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0"><span class="hint-progress-fill"></span></span></button>
				<button type="button" data-hint-level="3" class="btn btn-outline-secondary btn-sm hint-level-button"><span>3단계 힌트</span><span class="hint-progress" role="progressbar" aria-label="3단계 힌트 해제까지 진행" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0"><span class="hint-progress-fill"></span></span></button>
			</div>
		</div>
	`;
}

// footer event 실행
function initFooterEvents(){
	$('.hint-area .hint-levels .btn').click(function(){ // 힌트버튼 클릭
		const hintLevel = parseInt($(this).attr('data-hint-level'), 10);
		const hintState = getHintUsed();
		const stageHintState = hintState && hintState.hint && hintState.hint[getGameStage() - 1];
		const previousHintsOpened = Array.from({ length: hintLevel - 1 }, (_, index) => stageHintState && stageHintState['is' + (index + 1)] === 'Y').every(Boolean);
		if(!previousHintsOpened) return;

		if($(this).hasClass('is-used')){
			showExistHint(hintLevel);
		}else{
			if($(this).prop('disabled')) return;
			showExistHint(hintLevel);
			setHintUsed(getHintUsed(), getGameStage()-1, 'is' + hintLevel, this);
			updateHintBtn();
		}
	});
	$('#popup-close-btn').click(closePopup);

	setStageStartTime();

	updateHintBtn(); // 힌트 버튼 업데이트
	// setInterval(updateDisplayTime, 60*1000); // 1분 간격으로 업데이트
	setInterval(updateHintBtn, 1000);
}

// 힌트 버튼 업데이트트
function updateHintBtn(){
	const hintState = getHintUsed();
	const currentStage = parseInt(getGameStage(), 10);
	const stageHintState = hintState && hintState.hint && hintState.hint[currentStage - 1];
	const timeDifferenceMs = Date.now() - getStageStartTime();

	$('.hint-area .hint-levels .btn').each(function(index, element) {
		const hintLevel = parseInt($(this).attr("data-hint-level"), 10);
		const unlockAfterMinutes = hintLevel;
		const previousHintsOpened = Array.from({ length: hintLevel - 1 }, (_, previousIndex) => stageHintState && stageHintState['is' + (previousIndex + 1)] === 'Y').every(Boolean);
		const isTimeUnlocked = timeDifferenceMs >= unlockAfterMinutes * 60 * 1000;
		const isUsed = $(this).hasClass('is-used');
		const isAvailable = previousHintsOpened && isTimeUnlocked;
		const progress = Math.min(100, Math.floor(timeDifferenceMs / (unlockAfterMinutes * 60 * 1000) * 100));
		const progressBar = $(this).find('.hint-progress');
		progressBar.find('.hint-progress-fill').css('width', progress + '%');
		progressBar.attr('aria-valuenow', progress);
		progressBar.prop('hidden', isUsed || isTimeUnlocked);

		if(previousHintsOpened && isUsed){
			$(this).prop('disabled', false);
		}else if(isAvailable){
			$(this).prop('disabled', false).removeClass('is-locked').addClass('is-available');
		}else{
			$(this).prop('disabled', true).removeClass('is-available').addClass('is-locked');
		}
	});
}

function changeLockImg(obj, newBgIndex){
	const newBg = "../../img/lock/lock_" +  newBgIndex + "_off.png";

	const img = new Image();
	img.src = newBg;

	img.onload = function () {
	// 이미지가 완전히 로드된 후에 바꾸기
	obj.css("background-image", `url('${newBg}')`);
	};
}

// 진행상태 초기화
function initProgress(){
	const progressBarHTML = `
            <div class="progress game-progress mb-3">
                <div id="gameProgress" class="progress-bar" role="progressbar" style="width: 0%;" aria-valuenow="0" aria-valuemin="0" aria-valuemax="100">
                    0%
                </div>
            </div>
        `;

        // header의 맨 하위에 진행 바 삽입
	// $("main").append(progressBarHTML);
	
	$("div.remaining-time-box").after(progressBarHTML);
	updateProgress();
}

// 진행상태 업데이트
function updateProgress() {
	const currentStage = getGameStage();
	const totalStages = getPuzzleDataLength();

	if (currentStage <= totalStages) {
		// 현재 단계를 퍼센트로 변환
		const percentage = (currentStage / totalStages) * 100;
		const progressBar = $("#gameProgress");
		
		// 진행 바의 스타일과 텍스트 업데이트
		progressBar.css("width", percentage + "%");
		progressBar.attr("aria-valuenow", percentage);
		// progressBar.text(Math.round(percentage) + "%");
		progressBar.text(""); // 텍스트를 비워서 숨김

	} else {
		// alert("게임이 완료되었습니다!");
	}
}

/**
 * 이전 페이지가 있는 경우 뒤로 가고, 없는 경우 창을 닫는 공통 함수
 */
function goTestOrClose() {
    // history.length가 1보다 크고, 리퍼러(이전 페이지 주소)가 존재하는 경우 이전 페이지로 이동
    if (window.history.length > 1 && document.referrer !== '') {
        // window.history.back();
		location.href = 'lockTest.html';
    } else {
        // 이전 페이지가 없으면 창 닫기 시도
        window.close();
    }
}
