// 장면 자막과 이미지. 문제 데이터와 분리해 장면 순서만 관리한다.
window.storyScenes0505 = {
  intro: {
    title: '헨젤이 사라진 아침',
    startLabel: '인트로 시작',
    endLabel: '게임 시작',
    music: '../../bgm/good_b_music-fairytail-quest-for-game-394561.mp3',
    frames: [
      { image: '../../img/0505/storyboard/intro-01-family.png', caption: '헨젤과 그레텔은 숲 근처의 작은 집에 살았어요.', seconds: 4, motion: 'zoomIn' },
      { image: '../../img/0505/storyboard/intro-02-door.png', caption: '어느 아침, 그레텔은 헨젤을 깨우러 방으로 갔어요.', seconds: 4, motion: 'panRight' },
      { image: '../../img/0505/storyboard/intro-03-empty-room.png', caption: '하지만 헨젤은 없었어요.', seconds: 4, motion: 'panUp' },
      { image: '../../img/0505/storyboard/intro-04-empty-clock-wall.png', caption: '헨젤도 벽시계도 사라졌어요. 대체 무슨 일이 있었던 걸까요?', seconds: 5, focus: '60% 25%', motion: 'zoomIn' }
    ]
  },
  forest: {
    title: '헨젤의 흔적을 따라',
    startLabel: '이야기 시작',
    endLabel: '다음 문제로',
    music: '../../bgm/geoffharvey-the-magic-tree-150606.mp3',
    frames: [
      { image: '../../img/0505/storyboard/transition-a-note-hidden.png', caption: '헨젤은 벽시계 안에 쪽지를 숨기고 방을 나섰어요. 잠시 뒤, 벽시계가 쿵! 하고 바닥에 떨어져 조각조각 깨졌어요.', seconds: 5, motion: 'zoomIn' },
      { image: '../../img/0505/storyboard/transition-a-hansel.png', caption: '새엄마를 따라 숲으로 간 헨젤은 집으로 돌아올 길을 찾으려고 빵 부스러기를 떨어뜨렸어요.', seconds: 5, motion: 'panRight' },
      { image: '../../img/0505/storyboard/transition-a-note.png', caption: '한편 시계를 맞춘 그레텔은 안에 숨겨진 쪽지를 발견했어요.', seconds: 4, motion: 'zoomIn' },
      { image: '../../img/0505/storyboard/transition-a-note-read.png', caption: '그레텔은 쪽지를 읽었어요. “그레텔, 새엄마가 잠깐 같이 가자고 했어. 오래 돌아오지 않으면 나를 찾아줘.”', seconds: 6, motion: 'zoomIn' },
      { image: '../../img/0505/storyboard/transition-a-forest-clean.png', caption: '그레텔은 숲길에 남은 빵 부스러기를 따라 헨젤의 흔적을 찾아갔어요.', seconds: 5, motion: 'panUp' },
      { image: '../../img/0505/storyboard/transition-a-stump.png', caption: '부스러기 흔적은 오래된 그루터기 앞에서 끊겼어요.', seconds: 5, focus: '72% 46%', motion: 'zoomIn' }
    ]
  },
  candy: {
    title: '숲속 과자집',
    startLabel: '이야기 시작',
    endLabel: '다음 문제로',
    music: '../../bgm/sonican-enchanted-fantasy-mystical-loop-359189.mp3',
    frames: [
      { image: '../../img/0505/storyboard/stage5-8-01-stump.png', caption: '빵가루를 따라가던 그레텔은 그루터기 틈에서 수상한 쪽지를 발견했어요.', seconds: 5, motion: 'zoomIn' },
      { image: '../../img/0505/storyboard/stage5-8-02-first-lock.png', caption: '쪽지에 숨겨진 암호를 풀자 그루터기 안에 숨겨진 상자가 나타났어요.', seconds: 5, focus: '50% 60%', motion: 'zoomIn' },
      { image: '../../img/0505/storyboard/stage5-8-03-map-found.png', caption: '또 하나의 수수께끼를 풀자 상자가 열리고 비밀 지도가 나왔어요.', seconds: 5, focus: '60% 54%', motion: 'zoomIn' },
      { image: '../../img/0505/storyboard/stage5-8-04-forest-route.png', caption: '그레텔은 지도를 보며 숲속 깊은 곳으로 걸어갔어요.', seconds: 5, focus: '58% 45%', motion: 'panUp' },
      { image: '../../img/0505/storyboard/stage5-8-05-arrow-door.png', caption: '마침내 과자집에 도착한 그레텔은 문에 숨겨진 암호를 풀고 안으로 들어갔어요.', seconds: 5, focus: '70% 48%', motion: 'zoomIn' }
    ]
  },
  ending: {
    title: '다시 만난 가족',
    startLabel: '엔딩 시작',
    endLabel: '결과 보기',
    music: '../../bgm/good_b_music-happy-staccato-main-142907.mp3',
    frames: [
      { image: '../../img/0505/storyboard/ending-01-reunion.png', caption: '마침내 오빠를 찾아낸 그레텔은 헨젤에게 무슨 일이 있었는지 물었어요.', seconds: 5, motion: 'zoomIn' },
      { image: '../../img/0505/storyboard/ending-02-witch-reveal.png', caption: '헨젤을 데려간 사람은 진짜 새엄마가 아니었어요. 새엄마로 변장한 마녀가 헨젤을 과자집으로 유인해 가두었던 거예요.', seconds: 6, focus: '48% 35%', motion: 'zoomIn' },
      { image: '../../img/0505/storyboard/ending-03-cage-open.png', caption: '그레텔은 헨젤을 구하기 위해 마법의 주문을 외쳤어요. “운명을 뒤집어라!” 그러자 굳게 잠겨 있던 철창 문이 열렸어요.', seconds: 7, focus: '50% 55%', motion: 'panUp' },
      { image: '../../img/0505/storyboard/ending-04-home-spell.png', caption: '그레텔은 오빠의 손을 꼭 잡고 마지막 마법의 주문을 외쳤어요. “HOME!”', seconds: 6, motion: 'zoomIn' },
      { image: '../../img/0505/storyboard/ending-05-home-appears.png', caption: '눈부신 마법의 빛이 사라지자 두 아이의 눈앞에 그토록 그리웠던 집이 나타났어요.', seconds: 6, motion: 'panUp' },
      { image: '../../img/0505/storyboard/ending-06-family-greeting.png', caption: '두 아이가 무사히 집으로 돌아오자 걱정하며 기다리던 아빠와 새엄마가 반갑게 맞아 주었어요.', seconds: 6, motion: 'panRight' },
      { image: '../../img/0505/storyboard/ending-07-happy-family.png', caption: '그렇게 길고도 신비로운 모험은 끝이 났어요. 헨젤과 그레텔은 사랑하는 가족과 함께 오래오래 행복하게 살았답니다.', seconds: 7, motion: 'zoomOut' }
    ]
  }
};
