(function () {
  const params = new URLSearchParams(location.search);
  const sceneName = params.get('scene');
  const preview = params.get('mode') === 'preview';
  const scene = window.storyScenes0505 && window.storyScenes0505[sceneName];
  const expectedStage = { intro: 0, forest: 4, candy: 8, ending: 13 }[sceneName];
  if (!scene || (!preview && (getGameStage() !== expectedStage || getCurrentPlayerPage() !== 'storyScene.html?scene=' + sceneName))) {
    if (preview) location.replace('../test/0505-stage-test.html');
    else goCurrentPage();
    return;
  }

  const images = [document.getElementById('story-image-a'), document.getElementById('story-image-b')];
  const caption = document.getElementById('story-caption');
  const title = document.getElementById('story-title');
  const topBar = document.querySelector('.story-scene__top');
  const endOverlay = document.getElementById('story-end');
  const playButton = document.getElementById('story-play');
  const muteButton = document.getElementById('story-mute');
  const muteLabel = document.getElementById('story-mute-label');
  const skipButton = document.getElementById('story-skip');
  const audio = document.getElementById('story-audio');
  const audioStart = document.getElementById('story-audio-start');
  const audioPlayButton = document.getElementById('story-audio-play');
  const loading = document.getElementById('story-loading');
  const loadingText = document.getElementById('story-loading-text');
  const spinner = document.getElementById('story-spinner');
  const startActions = document.getElementById('story-start-actions');
  const silentButton = document.getElementById('story-start-silent');
  const musicVolume = .48;
  const fadeSeconds = 3.5;
  const sceneSeconds = scene.frames.reduce((total, frame) => total + frame.seconds, 0);
  const cameraMoves = {
    zoomIn:  { from: [0, 0, 1.04], to: [0, 0, 1.12] },
    zoomOut: { from: [0, 0, 1.12], to: [0, 0, 1.04] },
    panRight:{ from: [-1.5, 0, 1.10], to: [1.5, 0, 1.10] },
    panUp:   { from: [0, 1.5, 1.10], to: [0, -1.5, 1.10] }
  };
  let index = 0;
  let activeImage = -1;
  let timer = null;
  let fadeFrame = null;
  let finished = false;
  let sceneComplete = false;
  let skipping = false;
  let sceneStarted = false;
  let silentPlayback = false;
  let playbackStartedAt = 0;
  let audioStartTime = 0;
  let loadAttempt = 0;
  let imageLoadFailed = false;
  const preloadedImages = [];
  title.textContent = scene.title;
  audio.src = scene.music;
  // Story music should play once. A looping track can keep playing if a hidden
  // tab throttles the frame timers that normally finish the scene.
  audio.loop = false;
  audio.volume = musicVolume;
  audio.muted = false;

  function updateMusicButton(state) {
    const on = state === 'on';
    muteButton.classList.toggle('is-off', !on);
    muteButton.setAttribute('aria-pressed', String(on));
    muteButton.setAttribute('aria-label', on ? '음악 끄기' : '음악 켜기');
    muteLabel.textContent = on ? '켜짐' : state === 'off' ? '꺼짐' : state === 'error' ? '오류' : '켜기';
  }

  function showLoading(message) {
    loadingText.textContent = message;
    loading.hidden = false;
    spinner.hidden = false;
    startActions.hidden = true;
  }

  function showReady() {
    loading.hidden = true;
    startActions.hidden = false;
    audioPlayButton.textContent = scene.startLabel || '이야기 시작';
    audioPlayButton.disabled = false;
    audioPlayButton.hidden = false;
    silentButton.hidden = true;
  }

  function showLoadFailure(message, audioFailure) {
    imageLoadFailed = !audioFailure;
    loadingText.textContent = message;
    loading.hidden = false;
    spinner.hidden = true;
    startActions.hidden = false;
    audioPlayButton.hidden = true;
    silentButton.textContent = audioFailure ? '음악 없이 시작' : '장면 건너뛰기';
    silentButton.hidden = false;
  }

  function preloadImage(url) {
    return new Promise((resolve, reject) => {
      const image = new Image();
      preloadedImages.push(image);
      image.onload = async () => {
        try { if (image.decode) await image.decode(); } catch (_) { /* Loaded image can still be shown. */ }
        resolve();
      };
      image.onerror = reject;
      image.src = url;
    });
  }

  function preloadAudio() {
    if (audio.readyState >= HTMLMediaElement.HAVE_FUTURE_DATA) return Promise.resolve();
    return new Promise((resolve, reject) => {
      const timeout = setTimeout(() => { cleanup(); reject(new Error('audio timeout')); }, 15000);
      function cleanup() {
        clearTimeout(timeout);
        audio.removeEventListener('canplay', ready);
        audio.removeEventListener('error', failed);
      }
      function ready() { cleanup(); resolve(); }
      function failed() { cleanup(); reject(new Error('audio load failed')); }
      audio.addEventListener('canplay', ready);
      audio.addEventListener('error', failed);
      audio.load();
    });
  }

  async function prepareScene() {
    const attempt = ++loadAttempt;
    showLoading('이야기 준비 중…');
    const imageUrls = [...new Set(scene.frames.map(frame => frame.image))];
    const [imageResult, audioResult] = await Promise.allSettled([
      Promise.all(imageUrls.map(preloadImage)), preloadAudio()
    ]);
    if (attempt !== loadAttempt || finished) return;
    if (imageResult.status === 'rejected') {
      showLoadFailure('그림을 불러오지 못했어요.', false);
    } else if (audioResult.status === 'rejected') {
      showLoadFailure('음악을 불러오지 못했어요.', true);
    } else {
      showReady();
    }
  }

  function startScene(silent = false) {
    if (sceneStarted || finished) return;
    sceneStarted = true;
    silentPlayback = silent;
    playbackStartedAt = performance.now();
    audioStartTime = audio.currentTime;
    audioStart.hidden = true;
    renderFrame();
    if (silentPlayback) scheduleSilentSync();
  }

  function tryPlayAudio() {
    try {
      const playPromise = audio.play();
      if (playPromise && typeof playPromise.then === 'function') {
        playPromise.then(() => {
          if (!finished && !sceneComplete) {
            updateMusicButton(audio.muted ? 'off' : 'on');
            startScene(false);
          }
        }).catch(error => {
          if (finished || sceneComplete) return;
          updateMusicButton(error && error.name === 'NotAllowedError' ? 'blocked' : 'error');
          if (!sceneStarted) showLoadFailure('음악을 재생하지 못했어요.', true);
        });
      } else {
        updateMusicButton('on');
        startScene(false);
      }
    } catch (error) {
      updateMusicButton('error');
      if (!sceneStarted) showLoadFailure('음악을 재생하지 못했어요.', true);
    }
  }

  function fadeAudio(duration, onComplete) {
    if (fadeFrame !== null) cancelAnimationFrame(fadeFrame);
    if (audio.paused) {
      if (onComplete) onComplete();
      return;
    }
    const initialVolume = audio.volume;
    const start = performance.now();
    function step(now) {
      const progress = Math.min(1, (now - start) / duration);
      audio.volume = Math.max(0, initialVolume * (1 - progress));
      if (progress < 1) fadeFrame = requestAnimationFrame(step);
      else {
        fadeFrame = null;
        if (onComplete) onComplete();
      }
    }
    fadeFrame = requestAnimationFrame(step);
  }

  function renderFrame(frameElapsed = 0) {
    const frame = scene.frames[index];
    const nextImage = activeImage === 0 ? 1 : 0;
    const incoming = images[nextImage];
    const outgoing = activeImage < 0 ? null : images[activeImage];
    const move = cameraMoves[frame.motion] || cameraMoves.zoomIn;
    incoming.style.backgroundImage = `url("${frame.image}")`;
    incoming.style.backgroundPosition = frame.focus || 'center';
    incoming.style.setProperty('--from-x', `${move.from[0]}%`);
    incoming.style.setProperty('--from-y', `${move.from[1]}%`);
    incoming.style.setProperty('--from-scale', move.from[2]);
    incoming.style.setProperty('--to-x', `${move.to[0]}%`);
    incoming.style.setProperty('--to-y', `${move.to[1]}%`);
    incoming.style.setProperty('--to-scale', move.to[2]);
    incoming.style.zIndex = '2';
    if (outgoing) outgoing.style.zIndex = '1';
    incoming.style.animation = 'none';
    void incoming.offsetWidth;
    incoming.style.animation = `story-camera ${frame.seconds}s linear both`;
    incoming.style.animationDelay = frameElapsed > 0 ? `-${frameElapsed}s` : '0s';
    incoming.classList.add('is-visible');
    if (outgoing) outgoing.classList.remove('is-visible');
    activeImage = nextImage;

    caption.classList.remove('is-visible');
    caption.textContent = frame.caption;
    requestAnimationFrame(() => caption.classList.add('is-visible'));
  }

  function syncSceneToPlayback() {
    if (!sceneStarted || sceneComplete || finished) return;
    const elapsed = silentPlayback
      ? (performance.now() - playbackStartedAt) / 1000
      : Math.max(0, audio.currentTime - audioStartTime);

    if (elapsed >= sceneSeconds) {
      const fadeProgress = Math.min(1, (elapsed - sceneSeconds) / fadeSeconds);
      if (!silentPlayback) audio.volume = musicVolume * (1 - fadeProgress);
      if (fadeProgress >= 1) completeScene();
      return;
    }

    let frameStart = 0;
    let targetIndex = 0;
    while (targetIndex < scene.frames.length - 1 && elapsed >= frameStart + scene.frames[targetIndex].seconds) {
      frameStart += scene.frames[targetIndex].seconds;
      targetIndex++;
    }
    if (targetIndex !== index) {
      index = targetIndex;
      renderFrame(elapsed - frameStart);
    }
  }

  function scheduleSilentSync() {
    clearTimeout(timer);
    syncSceneToPlayback();
    if (!sceneComplete && !finished) timer = setTimeout(scheduleSilentSync, 100);
  }

  function completeScene() {
    if (sceneComplete) return;
    sceneComplete = true;
    clearTimeout(timer);
    if (fadeFrame !== null) cancelAnimationFrame(fadeFrame);
    audio.pause();
    audio.volume = 0;
    caption.classList.remove('is-visible');
    audioStart.hidden = true;
    topBar.hidden = true;
    muteButton.hidden = true;
    skipButton.hidden = true;
    playButton.textContent = scene.endLabel || '다음으로';
    endOverlay.hidden = false;
    requestAnimationFrame(() => endOverlay.classList.add('is-visible'));
  }

  function finish() {
    if (finished) return;
    finished = true;
    clearTimeout(timer);
    if (fadeFrame !== null) cancelAnimationFrame(fadeFrame);
    audio.pause();
    audio.currentTime = 0;
    if (preview) location.href = '../test/0505-stage-test.html';
    else finish0505StoryScene();
  }

  function skipScene() {
    if (finished || skipping || sceneComplete) return;
    skipping = true;
    skipButton.disabled = true;
    clearTimeout(timer);
    fadeAudio(350, finish);
  }

  playButton.addEventListener('click', finish);
  muteButton.addEventListener('click', () => {
    if (audio.paused && !sceneComplete) {
      audio.muted = false;
      updateMusicButton('on');
      tryPlayAudio();
      return;
    }
    audio.muted = !audio.muted;
    updateMusicButton(audio.muted ? 'off' : 'on');
  });
  skipButton.addEventListener('click', skipScene);
  audio.addEventListener('timeupdate', syncSceneToPlayback);
  audio.addEventListener('ended', () => {
    updateMusicButton('off');
    if (sceneStarted && !sceneComplete && !finished) completeScene();
  });
  audioPlayButton.addEventListener('click', () => {
    audioPlayButton.disabled = true;
    audioPlayButton.textContent = '음악 시작 중…';
    audio.muted = false;
    audio.volume = musicVolume;
    tryPlayAudio();
  });
  silentButton.addEventListener('click', () => {
    if (imageLoadFailed) {
      finish();
      return;
    }
    audio.pause();
    audio.muted = true;
    updateMusicButton('off');
    startScene(true);
  });
  window.addEventListener('pagehide', () => {
    loadAttempt++;
    clearTimeout(timer);
    if (fadeFrame !== null) cancelAnimationFrame(fadeFrame);
    audio.pause();
  });
  updateMusicButton('blocked');
  images[0].style.backgroundImage = `url("${scene.frames[0].image}")`;
  images[0].classList.add('is-visible');
  prepareScene();
})();
