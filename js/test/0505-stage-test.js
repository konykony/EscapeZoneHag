const STAGE_TEST_SUMMARIES = {
	1: "방 안에 숨은 시계 조각 모으기",
	2: "시계 조각을 맞춰 비밀번호 찾기",
	3: "사진과 옷 상자로 보관함 열기",
	4: "그림자와 목록에서 음식 찾기",
	5: "과일 계산으로 그루터기 열기",
	6: "과일 배열로 지도 상자 열기",
	7: "지도에서 과자집으로 가는 길 찾기",
	8: "화살표 규칙으로 과자집 문 열기",
	9: "쪽지 속 메시지 찾기",
	10: "그림 속 과일 개수 세기",
	11: "쓰레기통 암호로 뼈 찾기",
	12: "마법책의 주문 해독하기",
	13: "동물과 알파벳으로 탈출하기"
};

function openStagePreview(stage) {
	const puzzle = getPuzzleData(stage);
	if (!puzzle) return;

	if (stage === 1) {
		set0505TestModeState(1);
		location.href = "../play/clockCollect.html?mode=preview&stage=1";
		return;
	}

	if (stage === 2) {
		set0505TestModeState(2);
		location.href = "../play/clockPuzzle.html?mode=preview&stage=2";
		return;
	}

	clear0505TestModeState();
	location.href = `../play/${puzzle.lock}?mode=preview&stage=${stage}`;
}

$(document).ready(function() {
	clear0505TestModeState();
	$("#test-data-clear").on("click", function() {
		const cleared = clear0505TestData();
		$("#test-data-status")
			.text(cleared ? "테스트 데이터가 삭제되었습니다." : "테스트 데이터를 삭제하지 못했습니다.")
			.prop("hidden", false);
	});
	const $list = $("#stage-test-list");
	const storyLinks = [
		['intro', '인트로', '헨젤이 사라진 아침'],
		['forest', '장소 전환 1', '헨젤의 흔적을 따라'],
		['candy', '장소 전환 2', '숲속 과자집'],
		['ending', '엔딩', '다시 만난 가족']
	];
	const storyByScene = Object.fromEntries(storyLinks.map(([scene, label, summary]) => [scene, { label, summary }]));
	const orderedItems = [
		{ scene: 'intro' },
		...puzzleData.puzzle.filter((puzzle) => puzzle.stage >= 1 && puzzle.stage <= 4).map((puzzle) => ({ puzzle })),
		{ scene: 'forest' },
		...puzzleData.puzzle.filter((puzzle) => puzzle.stage >= 5 && puzzle.stage <= 8).map((puzzle) => ({ puzzle })),
		{ scene: 'candy' },
		...puzzleData.puzzle.filter((puzzle) => puzzle.stage >= 9 && puzzle.stage <= 13).map((puzzle) => ({ puzzle })),
		{ scene: 'ending' }
	];
	orderedItems.forEach(({ puzzle, scene }) => {
		if (puzzle) {
			const summary = STAGE_TEST_SUMMARIES[puzzle.stage] || "문제 살펴보기";
			const button = $("<button>", {
				type: "button",
				class: "stage-card",
				"aria-label": `${puzzle.stage}번 문제 테스트: ${summary}`
			});
			button.append($("<span>", { class: "stage-card__number", "aria-hidden": "true" }).text(`${puzzle.stage}번`));
			button.append($("<span>", { class: "stage-card__type" }).text(summary));
			button.on("click", () => openStagePreview(puzzle.stage));
			$list.append(button);
			return;
		}

		const { label, summary } = storyByScene[scene];
		const link = $('<a>', {
			class: 'stage-card story-video-card',
			href: `../play/storyScene.html?scene=${scene}&mode=preview`,
			'aria-label': `${label} 영상 미리보기: ${summary}`
		});
		link.append($('<span>', { class: 'stage-card__number', 'aria-hidden': 'true' }).text(label).css('flex-basis', '90px'));
		link.append($('<span>', { class: 'stage-card__type' }).text(`영상 미리보기 · ${summary}`));
		$list.append(link);
	});
	$('.story-test').prop('hidden', true);
});
