/**
 * 
 */
const puzzleData = {
	"gameId": "0505",
	"puzzle": [
		{
			"stage": 1,
			"title": "Tom",
			"solution": "CLOCK_PIECES_COLLECTED",
			"content" : "헨젤을 깨우러 방에 들어온 그레텔은 헨젤이 사라지고 벽시계가 깨져 있는 것을 발견했어요. 방 안에 흩어진 <strong>시계 조각</strong>을 모두 찾아보세요.",
			"successText": "시계 조각 9개를 모두 모았어요. 조각을 맞춰 벽시계를 완성해 보세요.",
			"lock": "clockCollect.html",
			"imgUrl" : ""
		},
		{
			"stage": 2,
			"title": "Tom",
			"solution": "0349",
			"content" : "모은 조각으로 벽시계를 맞춰 보세요. 완성된 시계에 남은 숫자로 시계 뒤에 숨겨진 칸을 열 수 있을까요?",
			"successText": "시계 뒤의 숨겨진 칸이 열렸어요. 안에는 헨젤이 남긴 쪽지가 있어요.",
			"lock": "clockPuzzle.html",
			"imgUrl" : "../../img/0505/puzzle03.png"
		},
		{
			"stage": 3,
			"title": "Tom",
			"solution": "6041",
			"content" : "시계 속 쪽지에는 “그레텔, 새엄마가 잠깐 같이 가자고 했어. 오래 돌아오지 않으면 나를 찾아줘.”라고 적혀 있었어요. 그레텔은 헨젤이 사진 옆 보관함에 무엇인가 넣어두었던 일을 떠올렸어요. 헨젤은 사진 속에서 <strong>머리부터 발끝</strong>까지 멋지게 차려입고 있었어요. 사진과 옷 상자를 살펴보고 보관함의 비밀번호를 찾아보세요.",
			"successText": "헨젤의 보관함이 열렸어요. 안에 숲속 과자집 그림이 있어요.",
			"lock": "inputNumber.html",
			"imgUrl" : "../../img/0505/puzzle01.png"
		},
		{
			"stage": 4,
			"title": "Tom",
			"solution": "BREAD",
			"content" : "헨젤의 보관함에서 숲속 과자집 그림을 찾았어요. 그레텔은 헨젤을 찾으러 나서기 전, 집 안 식량창고에서 먹을 것을 챙기려 해요. 냉장고에 붙은 식재료 목록과 그림자를 비교해 가져갈 음식을 찾아보세요.",
			"successText": "가져갈 음식은 빵이에요. 그레텔은 준비를 마치고 헨젤의 흔적을 찾아 나섰어요.",
			"lock": "inputText.html",
			"imgUrl" : "../../img/0505/puzzle04.png"
		},
		{
			"stage": 5,
			"title": "Tom",
			"solution": 942,
			"content" : "그레텔은 헨젤이 남긴 흔적을 따라 숲으로 들어왔어요. 갈림길의 그루터기 앞에서 흔적이 끊겼어요. 그루터기 틈에는 과일 계산이 그려진 종이가 있어요. 숫자를 알아내 숨겨진 뚜껑을 열어보세요.",
			"successText": "그루터기의 숨겨진 뚜껑이 열렸어요.",
			"lock": "inputNumber2.html"			,
			"imgUrl" : "../../img/0505/puzzle05.png"
		},
		{
			"stage": 6,
			"title": "Tom",
			"solution": 351,
			"content" : "그루터기 속 작은 상자 옆에서 곰·사자·토끼가 가진 사탕 수를 묻는 쪽지를 발견했어요. 그림의 단서를 풀고 상자의 비밀번호를 입력하세요.",
			"successText": "작은 상자가 열렸어요. 안에는 숲 지도가 있어요.",
			"lock": "inputNumber4.html",
			"imgUrl" : "../../img/0505/puzzle06.png"
		},
		{
			"stage": 7,
			"title": "Tom",
			"solution": "btn_candy_on.png,btn_cookie_on.png,btn_lollipop_on.png",
			"content" : "상자 안에는 숲 지도가 있었어요. 지도를 보던 그레텔의 배에서 꼬르륵 소리가 났어요. 그레텔은 배를 문지르며 지도를 다시 들여다보았어요. 갈림길에 선 그레텔은 어느 쪽으로 가야 할까요?",
			"successText": "과자집으로 이어지는 길을 찾았어요.",
			"lock": "inputMap.html",
			"imgUrl" : ""
		},
		{
			"stage": 8,
			"title": "Tom",
			"solution": "RIGHT,UP,RIGHT,DOWN",
			"content" : "지도대로 걸어가자 헨젤의 보관함에서 본 그림과 같은 과자집이 나타났어요. 문은 잠겨 있고, 옆에는 화살표 암호가 있어요. 규칙을 찾아 다음에 올 4개의 방향을 맞혀 문을 열어보세요.",
			"successText": "과자집 문이 열렸어요.",
			"lock": "inputDirection.html",
			"imgUrl" : ""
		},
		{
			"stage": 9,
			"title": "Tom",
			"solution": "도망가",
			"content" : "과자집에 들어온 그레텔에게 마녀가 먹을 것을 내주었어요. 그때 생쥐 한 마리가 쪽지를 건넸어요. 쪽지에 숨겨진 말을 찾아보세요.",
			"successText": "쪽지에는 ‘도망가’라는 경고가 숨어 있었어요.",
			"lock": "inputText.html",
			"imgUrl" : "../../img/0505/puzzle09.png"
		},
		{
			"stage": 10,
			"title": "Tom",
			"solution": {"buttons" : [
    	        {"color": "orange", "value": 3},
    	        {"color": "red", "value": 4},
    	        {"color": "green", "value": 3},
    	        {"color": "purple", "value": 1}
    	      ]},
			"content" : "쪽지의 경고가 마음에 걸렸지만, 그레텔은 헨젤을 찾기 전에는 돌아갈 수 없었어요. 마녀가 청소를 시키자 그림을 닦는 척 벽의 과일과 색깔 버튼을 살펴보았어요. 비밀문을 열어보세요.",
			"successText": "벽의 비밀문이 열렸어요.",
			"lock": "inputNumber3.html",
			"imgUrl" : ""
		},
		{
			"stage": 11,
			"title": "Tom",
			"solution": "뼈다귀",
			"content" : "비밀문 뒤에서 헨젤을 찾았어요. 헨젤은 마녀가 새엄마인 척 자신을 숲으로 데려왔다고 말했어요. 마녀가 헨젤을 확인하러 오자, 그레텔은 헨젤을 도울 방법을 생각했어요.",
			"successText": "뼈다귀를 찾았어요. 이제 헨젤을 도울 수 있겠어요.",
			"lock": "inputText.html",
			"imgUrl" : "../../img/0505/puzzle11.png"
		},
		{
			"stage": 12,
			"title": "Tom",
			"solution": "운명을 뒤집어라",
			"content" : "마녀가 잠든 사이, 헨젤과 그레텔은 마법책에서 저주를 되돌리는 주문을 찾았어요. 하지만 암호로 적혀 있어 읽을 수 없었어요. 암호를 풀어 주문을 알아내 보세요.",
			"successText": "주문을 해독했어요. 헨젤을 가둔 마법을 풀 수 있겠어요.",
			"lock": "inputText.html",
			"imgUrl" : "../../img/0505/puzzle12.png"
		},
		{
			"stage": 13,
			"title": "Tom",
			"solution": "HOME",
			"content" : "주문을 외우자 헨젤을 가둔 마법이 풀리고 탈출구가 나타났어요. 탈출구의 자물쇠에는 동물 그림과 알파벳이 있어요. 돌아갈 장소를 알아내 입력해 보세요.",
			"successText": "탈출구가 열렸어요. 헨젤과 그레텔이 집으로 돌아갑니다.",
			"lock": "inputAlphabet.html",
			"imgUrl" : "../../img/0505/puzzle13.png"
		},
	]
};


const hintConData = {
	"hint": [
		{
			"hint1": "<strong>헨젤과 그레텔의 집</strong> 곳곳을 살펴보세요.",
			"code1": 33020158,
			"hint2": "찾은 시계 조각마다 붙은 <strong>QR 코드</strong>를 스캔해 보세요.",
			"code2": 22020277,
			"hint3": "헨젤의 방 안에 숨겨진 <strong>시계 조각 9개</strong>의 QR 코드를 모두 스캔해야 해요.",
			"code3": 74020371,
		},
		{
			"hint1": "모은 시계 조각들을 3×3 모양으로 맞춰 보세요.",
			"code1": 33030158,
			"hint2": "시계가 완성되면 12시부터 시계 방향으로 숫자를 읽어 보세요.",
			"code2": 22030277,
			"hint3": "시계 뒤에 숨겨진 칸의 비밀번호는 <strong>0349</strong>입니다.",
			"code3": 74030371,
		},
		{
			"hint1": "<strong>헨젤의 옷 장</strong>을 찾아 살펴보세요.",
			"code1": 65010145,
			"hint2": "헨젤의 사진을 <strong>위에서 아래</strong>로 살펴보고 <strong>옷 상자</strong>와 비교해 보세요. 색깔마다 숫자가 적혀 있어요.",
			"code2": 48010227,
			"hint3": "머리는 노란색 <strong>6</strong>, 조끼는 파란색 <strong>0</strong>, 바지는 초록색 <strong>4</strong>, 신발은 갈색 <strong>1</strong>입니다. 정답은 <strong>6041</strong>입니다.",
			"code3": 86010327,
		},
		{
			"hint1": "냉장고에 붙어 있는 <strong>식재료 목록</strong>을 살펴보세요.",
			"code1": 94040180,
			"hint2": "<strong>그림자</strong>마다 <strong>식재료 목록</strong>에서 알맞은 이름을 찾아, 이름의 첫 글자를 차례로 읽어 보세요.",
			"code2": 31040295,
			"hint3": "정답은 <strong>BREAD</strong>입니다.",
			"code3": 36040389,
		},
		{
			"hint1": "첫째 줄에서 사과 세 개가 27이에요. 사과 한 개의 값은 얼마일까요?",
			"code1": 17050156,
			"hint2": "사과는 9예요. 바나나 그림 한 묶음에는 바나나 세 개가 있어요. 셋째 줄을 이용해 포도와 바나나 한 개의 값을 찾아보세요.",
			"code2": 47050238,
			"hint3": "비밀번호는 사과, 포도, 바나나 한 개 순서로 입력해요. 값은 9, 4, 2이므로 정답은 <strong>942</strong>예요.",
			"code3": 67050357,
		},
		{
			"hint1": "토끼가 사자에게 사탕 1개를 주면 사자의 사탕은 6개가 돼요. 원래 사자가 가지고 있는 사탕은 5개예요.",
			"code1": 19060163,
			"hint2": "사자가 가진 사탕 5개 중 2개를 토끼에게 주면, 세 동물이 가진 사탕 수가 모두 같아져요.",
			"code2": 58060244,
			"hint3": "곰은 사탕 3개, 사자는 5개, 토끼는 1개예요. 상자의 비밀번호는 <strong>351</strong>이에요.",
			"code3": 88060390,
		},
		{
			"hint1": "지도에 표시된 여러 길의 표식을 살펴보세요.",
			"code1": 89070160,
			"hint2": "먹을 수 있는 표식만 이어 보세요.",
			"code2": 91070230,
			"hint3": "<strong>쿠키 → 막대사탕 → 롤리팝</strong> 순서로 길을 따라가세요.",
			"code3": 53070388,
		},
		{
			"hint1": "<strong>과자의 집 외벽</strong>을 찾아 <strong>화살표</strong>를 살펴보세요.",
			"code1": 92080153,
			"hint2": "화살표를 <strong>네 개</strong>씩 끊어서 살펴보세요.",
			"code2": 27080213,
			"hint3": "다음 네 방향은 <strong>오른쪽 → 위 → 오른쪽 → 아래</strong>예요.",
			"code3": 51080317,
		},
		{
			// "hint1": "세 문장 안에 있는 단어에 색깔이 연결되어 있어요.",
			"hint1": "문장 아래에 색깔이 다른 동그라미 세 개가 보여요.",
			"code1": 19090192,
			"hint2": "색깔이 있는 글자는 ‘망’, ‘가’, ‘도’예요.",
			"code2": 19090222,
			"hint3": "색깔 순서대로 읽으면 <strong>도망가</strong>예요.",
			"code3": 41090371,
		},
		{
			"hint1": "벽의 그림에 있는 과일을 잘 세어 보세요.",
			"code1": 10100191,
			"hint2": "과일 색과 버튼 색이 서로 연결돼 있어요.",
			"code2": 50100283,
			"hint3": "주황 <strong>3</strong>, 빨강 <strong>4</strong>, 초록 <strong>3</strong>, 보라 <strong>1</strong>을 입력하세요.",
			"code3": 49100320,
		},
		{
			"hint1": "그림 아래 자음 <strong>ㄷㄱㄴ</strong>을 표 안에서 찾아보세요.",
			"code1": 29110118,
			"hint2": "<strong>ㄷ</strong>안에는 <strong>뼈</strong>가 적혀 있어요",
			"code2": 82110286,
			"hint3": "숨은 단어는 <strong>뼈다귀</strong>예요. 정답으로 입력해 보세요.",
			"code3": 28110366,
		},
		{
			"hint1": "<strong>바퀴 암호 해독기</strong>를 살펴보세요.",
			"code1": 68120127,
			"hint2": "암호의 <strong>U</strong>는 한글 <strong>ㅇ</strong>에 해당해요.",
			"code2": 13120295,
			"hint3": "암호를 모두 풀면 <strong>운명을 뒤집어라</strong>예요.",
			"code3": 19120349,
		},
		{
			"hint1": "동물과 알파벳, 순서를 잘 살펴보세요.",
			"code1": 53130189,
			"hint2": "새는 첫 번째, 여우는 마지막에 있어요.",
			"code2": 58130256,
			"hint3": "알파벳을 순서대로 놓으면 <strong>HOME</strong>이에요.",
			"code3": 61130340,
		},
	]
};
