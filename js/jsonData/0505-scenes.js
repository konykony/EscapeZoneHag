// 장면 자막과 이미지. 문제 데이터와 분리해 장면 순서만 관리한다.
window.storyScenes0505 = {
  intro: {
    title: '헨젤이 사라진 아침',
    startLabel: '인트로 시작',
    endLabel: '게임 시작',
    music: '../../bgm/good_b_music-happy-staccato-main-142907.mp3',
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
      { image: '../../img/0505/storyboard/transition-a-note-hidden.png', caption: '헨젤은 쪽지를 벽시계 뒤에 숨긴 뒤 방을 나섰어요. 잠시 후, 벽시계가 쿵! 하고 바닥에 떨어져 조각조각 깨졌어요.', seconds: 5, motion: 'zoomIn' },
      { image: '../../img/0505/storyboard/transition-a-hansel.png', caption: '새엄마를 따라 숲으로 간 헨젤은 집으로 돌아올 길을 찾으려고 빵 부스러기를 떨어뜨렸어요.', seconds: 5, motion: 'panRight' },
      { image: '../../img/0505/storyboard/transition-a-note.png', caption: '시계를 맞춘 그레텔은 안에 숨겨진 쪽지를 발견했어요.', seconds: 4, motion: 'zoomIn' },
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
      { image: '../../img/0505/storyboard/stage5-8-01-stump.png', caption: '그루터기 틈에서 과일 수식 쪽지를 발견했어요.', seconds: 4, motion: 'zoomIn' },
      { image: '../../img/0505/storyboard/stage5-8-02-first-lock.png', caption: '수식을 풀어 세 자리 번호를 알아냈어요. 자물쇠에 맞추자 뚜껑이 열렸어요.', seconds: 4, focus: '50% 60%', motion: 'zoomIn' },
      { image: '../../img/0505/storyboard/stage5-8-03-map-found.png', caption: '곰·사자·토끼의 사탕 수수께끼를 풀자 작은 상자가 열리고 지도가 나왔어요.', seconds: 4, focus: '60% 54%', motion: 'zoomIn' },
      { image: '../../img/0505/storyboard/stage5-8-04-forest-route.png', caption: '지도에서 사탕·쿠키·막대사탕 표식을 따라가자 과자집이 나타났어요.', seconds: 4, focus: '58% 45%', motion: 'panUp' },
      { image: '../../img/0505/storyboard/stage5-8-05-arrow-door.png', caption: '문 옆 화살표 암호를 풀자 잠긴 과자집 문이 열렸어요.', seconds: 4, focus: '70% 48%', motion: 'zoomIn' }
    ]
  },
  ending: {
    title: '다시 만난 가족',
    startLabel: '엔딩 시작',
    endLabel: '결과 보기',
    music: '../../bgm/good_b_music-fairytail-quest-for-game-394561.mp3',
    frames: [
      { image: '../../img/0505/storyboard/ending-reunion.png', caption: '과자집에서 그레텔은 비밀문 뒤의 헨젤을 찾아냈어요.', seconds: 5, motion: 'zoomIn' },
      { image: '../../img/0505/storyboard/ending-escape.png', caption: '남매는 힘을 합쳐 마녀의 집을 빠져나왔어요.', seconds: 5, focus: '50% 70%', motion: 'panUp' },
      { image: '../../img/0505/storyboard/ending-family-greeting.png', caption: '집에 돌아오자 아빠와 진짜 새엄마가 두 아이를 반겼어요.', seconds: 6, motion: 'panRight' },
      { image: '../../img/0505/storyboard/ending-hansel-story.png', caption: '헨젤은 마녀가 새엄마인 척하고 자신을 숲으로 데려갔다고 말했어요.', seconds: 6, focus: '48% 35%', motion: 'zoomIn' },
      { image: '../../img/0505/storyboard/ending-family.png', caption: '가족은 무사히 돌아온 헨젤과 그레텔을 꼭 안아주었어요.', seconds: 5, motion: 'zoomOut' }
    ]
  }
};
