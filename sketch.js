// 宣告全域變數 bgImg，用來儲存起始畫面載入成功的背景圖片物件「Code_Generated_Image」
let bgImg = null;

// 宣告布林變數 bgLoaded，用來記錄起始畫面背景圖片是否已經成功載入
let bgLoaded = false;

// 宣告布林變數 loadFailed，用來記錄起始畫面所有候選副檔名是否都載入失敗
let loadFailed = false;

// 宣告全域變數 clinicImg，用來儲存按下遊戲開始後進入下個畫面的背景圖片物件「Code_Generated_Image牙醫室」
let clinicImg = null;

// 宣告布林變數 clinicLoaded，用來記錄下個畫面背景圖片是否已經成功載入
let clinicLoaded = false;

// 宣告布林變數 clinicLoadFailed，用來記錄下個畫面背景所有候選副檔名是否都載入失敗
let clinicLoadFailed = false;

// 宣告全域變數 walkSheetImg，用來儲存角色1的精靈圖物件「主角走路.png」
let walkSheetImg = null;

// 宣告布林變數 walkSheetLoaded，用來記錄「主角走路.png」圖片是否已經成功載入
let walkSheetLoaded = false;

// 宣告布林變數 walkSheetLoadFailed，用來記錄「主角走路.png」是否載入失敗
let walkSheetLoadFailed = false;

// 宣告全域變數 sidekick1Img，用來儲存角色2預設狀態的精靈圖物件「配角1」
let sidekick1Img = null;

// 宣告布林變數 sidekick1Loaded，用來記錄「配角1」精靈圖是否已經成功載入
let sidekick1Loaded = false;

// 宣告布林變數 sidekick1LoadFailed，用來記錄「配角1」所有候選路徑與副檔名是否都載入失敗
let sidekick1LoadFailed = false;

// 宣告全域變數 sidekickCrouchImg，用來儲存角色2接近時的精靈圖物件「配角蹲下」
let sidekickCrouchImg = null;

// 宣告布林變數 sidekickCrouchLoaded，用來記錄「配角蹲下」精靈圖是否已經成功載入
let sidekickCrouchLoaded = false;

// 宣告布林變數 sidekickCrouchLoadFailed，用來記錄「配角蹲下」是否載入失敗
let sidekickCrouchLoadFailed = false;

// 宣告結算寶箱的四張卡片圖片狀態
const REWARD_CARD_NAMES = ['腦動有些大', '你還在睡嗎', '牙齒小高手', '牙齒小尖兵'];
let rewardCardImages = {}; // { [cardName]: { img: p5.Image | null, loaded: boolean } }

// 宣告離屏圖層 mouthBuffer，用來支援第三個頁面的放大鏡單一牙齒放大顯示
let mouthBuffer = null;

// 宣告陣列 mouthToothHitboxes，儲存大嘴巴各顆牙齒的螢幕位置與附圖字幕資訊
let mouthToothHitboxes = [];

// 宣告第三個頁面的蛀牙、三題關卡、得分星星與震動狀態
const TOTAL_QUIZ_COUNT = 3;
let cavityToothIndex = -1;
let cavityFound = false;
let quizQueue = [];
let currentQuestionNum = 1; // 1 ~ 3
let currentQuiz = null;
let quizAnswerResult = null; // null | { choice: 'O' | 'X', isCorrect: boolean }
let mouthAnsweredCount = 0;
let mouthCorrectCount = 0;
let starScore = 0;
let shakeFramesRemaining = 0;
let shakeMagnitude = 0;

// 宣告第四個頁面（next_stage）掉落物、炸彈蹲下、7題不重複作答與挑戰失敗狀態
const NEXT_STAGE_TARGET_ANSWERS = 7;
let fallingItems = [];
let nextSpawnFrame = 0;
let stageCrouchTimer = 0;
let stageQuestionDeck = []; // 第四關不重複題庫池
let stageActiveQuestion = null; // { type: 'mcq' | 'tf', prompt: string, options?: string[], answer: string | number, tip: string }
let stageAnswerState = null; // null | { chosen: string | number, isCorrect: boolean }
let stageAnsweredCount = 0;
let stageCorrectCount = 0;
let stageFailedVisible = false;
let stageMcqRects = [];
let stageTfRects = { circle: null, cross: null, next: null };
let stageFailReturnBtn = null;

// 宣告結算畫面序列動畫狀態
let settlementStartFrame = 0;
let chestPopProgress = 0; // 0 ~ 1
let chestOpenAnim = 0; // 0 ~ 1
let cardPopProgress = 0; // 0 ~ 1
let revealedCardName = '';
let settlementButtons = {
  retry: null,
  home: null
};

// 宣告起始畫面「遊戲說明」模式狀態與按鈕矩形
let showingInstructions = false;
let guideBtn = { x: 0, y: 0, w: 0, h: 0 };
let guideBackBtn = { x: 0, y: 0, w: 0, h: 0 };

// 宣告手機／平板觸控控制狀態（第二至第四頁）
let touchNavButtons = { left: null, right: null };
let touchHeldLeft = false;
let touchHeldRight = false;
let touchJumpQueued = false;
let lastTapLeftTime = 0;
let lastTapRightTime = 0;

let quizUI = {
  panelX: 0,
  panelY: 0,
  panelW: 0,
  panelH: 0,
  circleBtn: { x: 0, y: 0, w: 0, h: 0 },
  crossBtn: { x: 0, y: 0, w: 0, h: 0 },
  nextBtn: { x: 0, y: 0, w: 0, h: 0 }
};

// 宣告字串變數 currentScene，記錄目前畫面狀態（'start'、'clinic'、'mouth'、'next_stage'、'after_stage'）
let currentScene = 'start';

// 宣告字串變數 challengeChoice，用來記錄玩家在角色2方框中選擇的結果（'none'、'accept' 或 'decline'）
let challengeChoice = 'none';

// 宣告物件變數 challengeBoxUI，用來儲存角色2上方白色方框與「挑戰」、「不挑戰」按鈕的矩形範圍
let challengeBoxUI = {
  boxX: 0,
  boxY: 0,
  boxW: 0,
  boxH: 0,
  acceptBtn: { x: 0, y: 0, w: 0, h: 0 },
  declineBtn: { x: 0, y: 0, w: 0, h: 0 }
};

// 宣告物件變數 char1，用來儲存角色1的狀態、位置、速度、朝向與跳躍狀態
let char1 = {
  active: false,
  x: 0,
  y: 0,
  vx: 0,
  vy: 0,
  isJumping: false,
  facing: 1,
  isMoving: false
};

// 宣告物件變數 char2，用來儲存角色2的生成狀態、位置與是否處於蹲下狀態
let char2 = {
  active: false,
  x: 0,
  y: 0,
  isCrouching: false
};

// 宣告物件變數 stageSidekick，用來儲存第四個畫面咖啡磚頭上配角的移動與跳躍狀態
let stageSidekick = {
  active: false,
  x: 0,
  y: 0,
  vx: 0,
  vy: 0,
  isJumping: false,
  facing: 1,
  isMoving: false
};

// 宣告常數陣列 extensions，列出依序嘗試尋找圖片的常見副檔名
const extensions = ['png', 'jpg', 'jpeg', 'webp'];

// 宣告常數陣列 sidekick1Candidates，列出「配角1」可能的資料夾路徑與檔名組合
const sidekick1Candidates = [
  '主角/配角/配角1.png',
  '主角/配角/配角1.jpg',
  '主角/配角/配角1.jpeg',
  '主角/配角/配角1.webp',
  '配角/配角1.png',
  '配角/配角1.jpg',
  '配角/配角1.jpeg',
  '配角/配角1.webp',
  '配角1.png',
  '配角1.jpg',
  '配角1.jpeg',
  '配角1.webp'
];

// 宣告常數陣列 sidekickCrouchCandidates，列出「配角蹲下」可能的資料夾路徑與檔名組合
const sidekickCrouchCandidates = [
  '主角/配角/配角蹲下.png',
  '主角/配角/配角蹲下.jpg',
  '主角/配角/配角蹲下.jpeg',
  '主角/配角/配角蹲下.webp',
  '配角/配角蹲下.png',
  '配角/配角蹲下.jpg',
  '配角/配角蹲下.jpeg',
  '配角/配角蹲下.webp',
  '配角蹲下.png',
  '配角蹲下.jpg',
  '配角蹲下.jpeg',
  '配角蹲下.webp'
];

let extIndex = 0;
let clinicExtIndex = 0;
let sidekick1CandIndex = 0;
let sidekickCrouchCandIndex = 0;

// 角色精靈圖尺寸與影格常數
const WALK_SHEET_FILE = '主角走路.png';
const WALK_SHEET_WIDTH = 323;
const WALK_SHEET_HEIGHT = 104;
const WALK_FRAME_COUNT = 4;

const SIDEKICK1_SHEET_WIDTH = 141;
const SIDEKICK1_SHEET_HEIGHT = 118;
const SIDEKICK1_FRAME_COUNT = 3;

const SIDEKICK_CROUCH_SHEET_WIDTH = 139;
const SIDEKICK_CROUCH_SHEET_HEIGHT = 115;
const SIDEKICK_CROUCH_FRAME_COUNT = 2;

// 咖啡磚頭地板固定層數
const BRICK_ROW_COUNT = 4;

// 依附圖對照的上排（1~8）與下排（a~h）牙齒名稱與萌發年齡
const UPPER_TOOTH_INFO = {
  1: { code: '1', name: '中切牙', age: '7-8歲' },
  2: { code: '2', name: '側切牙', age: '8-9歲' },
  3: { code: '3', name: '尖牙', age: '11-12歲' },
  4: { code: '4', name: '第一雙尖牙', age: '10-11歲' },
  5: { code: '5', name: '第二雙尖牙', age: '10-12歲' },
  6: { code: '6', name: '第一磨牙', age: '6-7歲' },
  7: { code: '7', name: '第二磨牙', age: '12-13歲' },
  8: { code: '8', name: '智齒', age: '17歲以上' }
};

const LOWER_TOOTH_INFO = {
  a: { code: 'a', name: '中切牙', age: '6-7歲' },
  b: { code: 'b', name: '側切牙', age: '7-8歲' },
  c: { code: 'c', name: '尖牙', age: '9-10歲' },
  d: { code: 'd', name: '第一雙尖牙', age: '10-11歲' },
  e: { code: 'e', name: '第二雙尖牙', age: '11-12歲' },
  f: { code: 'f', name: '第一磨牙', age: '6-7歲' },
  g: { code: 'g', name: '第二磨牙', age: '11-13歲' },
  h: { code: 'h', name: '智齒', age: '17歲以上' }
};

// 16 顆由左至右對應附圖編號：左側 8 -> 1，右側 1 -> 8
const UPPER_ROW_CODES = ['8', '7', '6', '5', '4', '3', '2', '1', '1', '2', '3', '4', '5', '6', '7', '8'];
// 16 顆由左至右對應附圖字母：左側 h -> a，右側 a -> h
const LOWER_ROW_CODES = ['h', 'g', 'f', 'e', 'd', 'c', 'b', 'a', 'a', 'b', 'c', 'd', 'e', 'f', 'g', 'h'];

// 第三關：保護牙齒相關是非題題庫（answer: 'O' 或 'X'）
const DENTAL_TRUE_FALSE_QUESTIONS = [
  {
    q: '每天睡前刷牙後，仍喝含糖飲料不會增加蛀牙風險。',
    answer: 'X',
    tip: '睡覺時唾液分泌減少，含糖飲料容易讓細菌產酸。'
  },
  {
    q: '使用含氟牙膏刷牙有助於強化琺瑯質、預防蛀牙。',
    answer: 'O',
    tip: '適當氟化物可幫助再礦化，提升牙齒抗酸能力。'
  },
  {
    q: '牙刷刷毛分岔或使用超過三個月就應該更換。',
    answer: 'O',
    tip: '刷毛變形會降低清潔效果，也容易刮傷牙齦。'
  },
  {
    q: '只靠刷牙就夠了，牙縫卡住食物不需要使用牙線。',
    answer: 'X',
    tip: '牙刷較難清到牙縫交界，搭配牙線才能清乾淨。'
  },
  {
    q: '每半年定期到牙醫診所檢查牙齒，有助及早發現蛀牙。',
    answer: 'O',
    tip: '定期檢查與洗牙能及早處理小蛀牙。'
  },
  {
    q: '吃完酸性或甜食後，漱口或喝白開水有助平衡酸鹼值。',
    answer: 'O',
    tip: '喝水或漱口能沖走殘渣，縮短酸蝕時間。'
  }
];

// 第四關：台灣健保給付洗牙相關是非題題庫（answer: 'O' 或 'X'）
const NHI_SCALING_TF_QUESTIONS = [
  {
    q: '台灣健保一般民眾每半年（180天）可享有一次免費牙結石清除（洗牙）。',
    answer: 'O',
    tip: '台灣健保提供13歲以上一般民眾每180天一次牙結石清除補助。'
  },
  {
    q: '台灣健保給付洗牙時，通常需要另外自費繳交掛號費。',
    answer: 'O',
    tip: '健保給付診療項目，院所仍可依規定收取掛號費（部分負擔依規定）。'
  },
  {
    q: '台灣健保給付的洗牙包含把牙齒美白到像瓷器一樣亮白。',
    answer: 'X',
    tip: '健保洗牙主要是清除牙結石與牙菌斑，牙齒美白屬於自費項目。'
  },
  {
    q: '孕婦或特定高風險族群，在健保規範下有更彈性的牙周照護或洗牙次數。',
    answer: 'O',
    tip: '懷孕期荷爾蒙變化易使牙齦腫脹，健保對孕婦有相關照護措施。'
  },
  {
    q: '未滿180天就去洗牙，台灣健保一定會自動全額給付第二次洗牙。',
    answer: 'X',
    tip: '未滿180天通常不符合一般常規預防性洗牙給付間隔，需由醫師評估或自費。'
  }
];

// 五顆牙齒文字
const toothLabels = ['牙', '齒', '小', '尖', '兵'];

// 起始畫面「遊戲開始」按鈕位置與尺寸
let startBtn = { x: 0, y: 0, w: 0, h: 0 };

function setup() {
  createCanvas(windowWidth, windowHeight);
  textAlign(CENTER, CENTER);
  mouthBuffer = createGraphics(windowWidth, windowHeight);

  tryLoadBackground();
  tryLoadClinicBackground();
  loadWalkSheetPng();
  tryLoadSidekick1();
  tryLoadSidekickCrouch();
  loadRewardCards();
}

// 判斷是否為手機／平板或窄螢幕裝置（第二至第四頁顯示左右移動按鈕）
function isMobileOrTabletDevice() {
  const hasTouch =
    (typeof window !== 'undefined' && ('ontouchstart' in window || (navigator && navigator.maxTouchPoints > 0)));
  return Boolean(hasTouch || width <= 1024);
}

function clearTouchMoveStates() {
  touchHeldLeft = false;
  touchHeldRight = false;
  touchJumpQueued = false;
}

// 處理左或右按鈕按下（支援單擊移動、按住持續移動與點兩下往上跳）
function handleDirectionButtonPress(dir) {
  const now = millis();
  if (dir === 'left') {
    touchHeldLeft = true;
    touchHeldRight = false;
    if (now - lastTapLeftTime <= 320) {
      touchJumpQueued = true;
      lastTapLeftTime = 0;
    } else {
      lastTapLeftTime = now;
    }
  } else if (dir === 'right') {
    touchHeldRight = true;
    touchHeldLeft = false;
    if (now - lastTapRightTime <= 320) {
      touchJumpQueued = true;
      lastTapRightTime = 0;
    } else {
      lastTapRightTime = now;
    }
  }
}

function handleDirectionButtonRelease(dir) {
  if (dir === 'left') {
    touchHeldLeft = false;
  } else if (dir === 'right') {
    touchHeldRight = false;
  }
}

function isPointInsideRect(px, py, rectObj) {
  if (!rectObj) return false;
  return (
    px >= rectObj.x - rectObj.w * 0.5 &&
    px <= rectObj.x + rectObj.w * 0.5 &&
    py >= rectObj.y - rectObj.h * 0.5 &&
    py <= rectObj.y + rectObj.h * 0.5
  );
}

// 繪製第二至第四頁的小型左右移動與雙擊跳躍按鈕（避開角色與嘴巴）
function drawTouchMoveButtons() {
  if (!isMobileOrTabletDevice()) {
    touchNavButtons = { left: null, right: null };
    return;
  }
  if (
    currentScene !== 'clinic' &&
    currentScene !== 'mouth' &&
    currentScene !== 'next_stage' &&
    currentScene !== 'after_stage'
  ) {
    touchNavButtons = { left: null, right: null };
    return;
  }

  push();
  colorMode(RGB, 255);

  const btnSize = constrain(min(width, height) * 0.09, 44, 58);
  const padX = max(14, btnSize * 0.28);
  const padY = currentScene === 'mouth' ? 14 : 10;
  const btnY = height - padY - btnSize * 0.5;
  const leftX = padX + btnSize * 0.5;
  const rightX = width - padX - btnSize * 0.5;

  touchNavButtons.left = { x: leftX, y: btnY, w: btnSize, h: btnSize };
  touchNavButtons.right = { x: rightX, y: btnY, w: btnSize, h: btnSize };

  const activeLeft = touchHeldLeft || isPointInsideRect(mouseX, mouseY, touchNavButtons.left);
  const activeRight = touchHeldRight || isPointInsideRect(mouseX, mouseY, touchNavButtons.right);

  rectMode(CENTER);

  noStroke();
  fill(10, 22, 42, 85);
  ellipse(leftX, btnY + 3, btnSize, btnSize);
  stroke(255, 255, 255, 210);
  strokeWeight(2);
  fill(activeLeft ? color(42, 132, 235, 225) : color(28, 42, 66, 185));
  ellipse(leftX, btnY, btnSize, btnSize);

  noStroke();
  fill(255, 255, 255);
  textAlign(CENTER, CENTER);
  textStyle(BOLD);
  textSize(btnSize * 0.44);
  text('←', leftX, btnY + 1);

  noStroke();
  fill(10, 22, 42, 85);
  ellipse(rightX, btnY + 3, btnSize, btnSize);
  stroke(255, 255, 255, 210);
  strokeWeight(2);
  fill(activeRight ? color(42, 132, 235, 225) : color(28, 42, 66, 185));
  ellipse(rightX, btnY, btnSize, btnSize);

  noStroke();
  fill(255, 255, 255);
  textSize(btnSize * 0.44);
  text('→', rightX, btnY + 1);

  pop();
}

// 依星星數決定寶箱打開出現的卡片名稱
function getRewardCardByStars(stars) {
  if (stars >= 9) {
    return '牙齒小尖兵';
  }
  if (stars >= 6) {
    return '牙齒小高手';
  }
  if (stars >= 3) {
    return '你還在睡嗎';
  }
  return '腦動有些大';
}

// 載入四張卡片檔案（牙齒小尖兵、牙齒小高手、你還在睡嗎、腦動有些大）
function loadRewardCards() {
  for (let i = 0; i < REWARD_CARD_NAMES.length; i++) {
    const cardName = REWARD_CARD_NAMES[i];
    rewardCardImages[cardName] = { img: null, loaded: false };
    const candidates = [
      `卡片/${cardName}.png`,
      `卡片/${cardName}.jpg`,
      `卡片/${cardName}.jpeg`,
      `卡片/${cardName}.webp`,
      `${cardName}.png`,
      `${cardName}.jpg`,
      `${cardName}.jpeg`,
      `${cardName}.webp`
    ];
    tryLoadCandidateList(candidates, 0, (loadedImg) => {
      rewardCardImages[cardName] = { img: loadedImg, loaded: true };
    });
  }
}

function tryLoadCandidateList(list, idx, onSuccess) {
  if (!list || idx >= list.length) return;
  loadImage(
    list[idx],
    (img) => {
      onSuccess(img);
    },
    () => {
      tryLoadCandidateList(list, idx + 1, onSuccess);
    }
  );
}

// 抽出一組不重複的三題是非題（第三關使用）
function buildThreeQuestions() {
  const pool = [...DENTAL_TRUE_FALSE_QUESTIONS];
  for (let i = pool.length - 1; i > 0; i--) {
    const j = floor(random(0, i + 1));
    const tmp = pool[i];
    pool[i] = pool[j];
    pool[j] = tmp;
  }
  return pool.slice(0, TOTAL_QUIZ_COUNT);
}

// 建立第四關「完全不重複」的題庫池（每次抽一題並從題庫移除）
function buildStageUniqueDeck() {
  const deck = [];

  for (let i = 0; i < NHI_SCALING_TF_QUESTIONS.length; i++) {
    const q = NHI_SCALING_TF_QUESTIONS[i];
    deck.push({
      type: 'tf',
      prompt: q.q,
      answer: q.answer,
      tip: q.tip
    });
  }

  const rowConfigs = [
    { rowText: '上排', infoMap: UPPER_TOOTH_INFO },
    { rowText: '下排', infoMap: LOWER_TOOTH_INFO }
  ];

  for (let r = 0; r < rowConfigs.length; r++) {
    const { rowText, infoMap } = rowConfigs[r];
    const keys = Object.keys(infoMap);

    for (let kIdx = 0; kIdx < keys.length; kIdx++) {
      const targetKey = keys[kIdx];
      const targetInfo = infoMap[targetKey];

      const ageDistractors = [];
      for (const k of keys) {
        if (k === targetKey) continue;
        const val = infoMap[k].age;
        if (val !== targetInfo.age && !ageDistractors.includes(val)) {
          ageDistractors.push(val);
        }
      }
      shuffleArrayInPlace(ageDistractors);
      const ageOptions = [targetInfo.age, ...ageDistractors.slice(0, 3)];
      shuffleArrayInPlace(ageOptions);

      deck.push({
        type: 'mcq',
        prompt: `【${rowText}牙齒圖】代號「${targetInfo.code}」的「${targetInfo.name}」，萌發年齡通常是幾歲？`,
        options: ageOptions,
        answer: ageOptions.indexOf(targetInfo.age),
        tip: `${rowText} ${targetInfo.code} 為「${targetInfo.name}」，萌發年齡為 ${targetInfo.age}。`
      });

      const nameDistractors = [];
      for (const k of keys) {
        if (k === targetKey) continue;
        const val = infoMap[k].name;
        if (val !== targetInfo.name && !nameDistractors.includes(val)) {
          nameDistractors.push(val);
        }
      }
      shuffleArrayInPlace(nameDistractors);
      const nameOptions = [targetInfo.name, ...nameDistractors.slice(0, 3)];
      shuffleArrayInPlace(nameOptions);

      deck.push({
        type: 'mcq',
        prompt: `【${rowText}牙齒圖】代號「${targetInfo.code}」（萌發年齡 ${targetInfo.age}）對應哪一種牙齒？`,
        options: nameOptions,
        answer: nameOptions.indexOf(targetInfo.name),
        tip: `${rowText} ${targetInfo.code} 為「${targetInfo.name}」，萌發年齡為 ${targetInfo.age}。`
      });
    }
  }

  shuffleArrayInPlace(deck);
  return deck;
}

function shuffleArrayInPlace(arr) {
  for (let i = arr.length - 1; i > 0; i--) {
    const j = floor(random(0, i + 1));
    const tmp = arr[i];
    arr[i] = arr[j];
    arr[j] = tmp;
  }
}

// 從第四關不重複題庫池抽出一題（抽過即移除，絕不重複）
function popUniqueStageQuestion() {
  if (!stageQuestionDeck || stageQuestionDeck.length === 0) {
    stageQuestionDeck = buildStageUniqueDeck();
  }
  return stageQuestionDeck.pop();
}

// 初始化進入第四個頁面（next_stage）
function enterNextStageScene() {
  currentScene = 'next_stage';
  showingInstructions = false;
  clearTouchMoveStates();
  if (mouthAnsweredCount === 0 && starScore <= 0) {
    starScore = TOTAL_QUIZ_COUNT;
  } else {
    starScore = mouthCorrectCount;
  }

  stageQuestionDeck = buildStageUniqueDeck();
  fallingItems = [];
  nextSpawnFrame = frameCount + 10;
  stageCrouchTimer = 0;
  stageActiveQuestion = null;
  stageAnswerState = null;
  stageAnsweredCount = 0;
  stageCorrectCount = 0;
  stageFailedVisible = false;
  chestPopProgress = 0;
  chestOpenAnim = 0;
  cardPopProgress = 0;
  revealedCardName = '';
  spawnStageSidekick();
  spawnFallingItem();
  cursor(ARROW);
}

// 作答完成後進入結算畫面
function enterAfterStageScene() {
  currentScene = 'after_stage';
  showingInstructions = false;
  clearTouchMoveStates();
  fallingItems = [];
  stageActiveQuestion = null;
  stageAnswerState = null;
  stageFailedVisible = false;
  settlementStartFrame = frameCount;
  chestPopProgress = 0;
  chestOpenAnim = 0;
  cardPopProgress = 0;
  revealedCardName = getRewardCardByStars(starScore);
  cursor(ARROW);
}

// 在上方隨機產生牙齒或炸彈掉落物
function spawnFallingItem() {
  const isBomb = random() < 0.42;
  const radius = max(24, min(width, height) * 0.042);
  const margin = radius + 28;
  const x = random(margin, max(margin + 10, width - margin));
  const y = -radius - random(10, 50);
  const vy = random(2.4, 4.3);
  const label = toothLabels[floor(random(0, toothLabels.length))];

  fallingItems.push({
    kind: isBomb ? 'bomb' : 'tooth',
    x,
    y,
    vy,
    r: radius,
    rot: random(-0.25, 0.25),
    vRot: random(-0.025, 0.025),
    label
  });
}

// 進入第三個頁面時初始化：隨機選一顆蛀牙，重置得分與三題不重複關卡
function enterMouthChallengeScene() {
  currentScene = 'mouth';
  showingInstructions = false;
  clearTouchMoveStates();
  starScore = 0;
  mouthAnsweredCount = 0;
  mouthCorrectCount = 0;
  currentQuestionNum = 1;
  quizQueue = buildThreeQuestions();
  currentQuiz = quizQueue[0];
  quizAnswerResult = null;
  cavityFound = false;
  shakeFramesRemaining = 0;
  cavityToothIndex = floor(random(0, 32));
  cursor(ARROW);
}

// 前進到下一題或完成三題；換題時重新隨機一顆蛀牙
function advanceToNextQuestionOrFinish() {
  if (currentQuestionNum < TOTAL_QUIZ_COUNT) {
    currentQuestionNum++;
    currentQuiz = quizQueue[currentQuestionNum - 1];
    quizAnswerResult = null;
    cavityFound = false;
    shakeFramesRemaining = 0;

    let nextIdx = floor(random(0, 32));
    if (nextIdx === cavityToothIndex) {
      nextIdx = (nextIdx + 1) % 32;
    }
    cavityToothIndex = nextIdx;
  } else {
    currentQuestionNum = TOTAL_QUIZ_COUNT + 1;
    currentQuiz = null;
    quizAnswerResult = null;
    cavityFound = false;
    shakeFramesRemaining = 0;
  }
}

function tryLoadBackground() {
  if (extIndex >= extensions.length) {
    loadFailed = true;
    return;
  }
  const fileName = 'Code_Generated_Image.' + extensions[extIndex];
  loadImage(
    fileName,
    (loadedImg) => {
      bgImg = loadedImg;
      bgLoaded = true;
      loadFailed = false;
    },
    () => {
      extIndex++;
      tryLoadBackground();
    }
  );
}

function tryLoadClinicBackground() {
  if (clinicExtIndex >= extensions.length) {
    clinicLoadFailed = true;
    return;
  }
  const clinicFileName = 'Code_Generated_Image牙醫室.' + extensions[clinicExtIndex];
  loadImage(
    clinicFileName,
    (loadedImg) => {
      clinicImg = loadedImg;
      clinicLoaded = true;
      clinicLoadFailed = false;
    },
    () => {
      clinicExtIndex++;
      tryLoadClinicBackground();
    }
  );
}

function loadWalkSheetPng() {
  loadImage(
    WALK_SHEET_FILE,
    (loadedImg) => {
      walkSheetImg = loadedImg;
      walkSheetLoaded = true;
      walkSheetLoadFailed = false;
    },
    () => {
      walkSheetLoadFailed = true;
      console.warn('找不到「主角走路.png」，請確認已將檔案移至與 sketch.js 同層');
    }
  );
}

function tryLoadSidekick1() {
  if (sidekick1CandIndex >= sidekick1Candidates.length) {
    sidekick1LoadFailed = true;
    console.warn('找不到「配角1」圖片，已嘗試候選路徑：', sidekick1Candidates);
    return;
  }
  const candidatePath = sidekick1Candidates[sidekick1CandIndex];
  loadImage(
    candidatePath,
    (loadedImg) => {
      sidekick1Img = loadedImg;
      sidekick1Loaded = true;
      sidekick1LoadFailed = false;
    },
    () => {
      sidekick1CandIndex++;
      tryLoadSidekick1();
    }
  );
}

function tryLoadSidekickCrouch() {
  if (sidekickCrouchCandIndex >= sidekickCrouchCandidates.length) {
    sidekickCrouchLoadFailed = true;
    console.warn('找不到「配角蹲下」圖片，已嘗試候選路徑：', sidekickCrouchCandidates);
    return;
  }
  const candidatePath = sidekickCrouchCandidates[sidekickCrouchCandIndex];
  loadImage(
    candidatePath,
    (loadedImg) => {
      sidekickCrouchImg = loadedImg;
      sidekickCrouchLoaded = true;
      sidekickCrouchLoadFailed = false;
    },
    () => {
      sidekickCrouchCandIndex++;
      tryLoadSidekickCrouch();
    }
  );
}

function getChar1Metrics() {
  const baseFrameW = WALK_SHEET_WIDTH / WALK_FRAME_COUNT;
  const baseFrameH = WALK_SHEET_HEIGHT;
  const visScale = constrain(min(width / 640, height / 360), 1.0, 2.2);
  const displayW = baseFrameW * visScale;
  const displayH = baseFrameH * visScale;
  const groundY = height * 0.84;
  const standingCenterY = groundY - displayH * 0.5;
  const minX = displayW * 0.5 + 16;
  const maxX = width - displayW * 0.5 - 16;

  return { displayW, displayH, groundY, standingCenterY, minX, maxX };
}

function getChar2Metrics(crouching = false) {
  const sheetW = crouching ? SIDEKICK_CROUCH_SHEET_WIDTH : SIDEKICK1_SHEET_WIDTH;
  const sheetH = crouching ? SIDEKICK_CROUCH_SHEET_HEIGHT : SIDEKICK1_SHEET_HEIGHT;
  const frameCount = crouching ? SIDEKICK_CROUCH_FRAME_COUNT : SIDEKICK1_FRAME_COUNT;

  const baseFrameW = sheetW / frameCount;
  const baseFrameH = sheetH;
  const visScale = constrain(min(width / 640, height / 360), 1.0, 2.0);
  const displayW = baseFrameW * visScale;
  const displayH = baseFrameH * visScale;
  const groundY = height * 0.84;
  const standingCenterY = groundY - displayH * 0.5;
  const rightSideX = width - displayW * 0.5 - 24;

  const c1Metrics = getChar1Metrics();
  const minRightOfChar1 = char1.x + c1Metrics.displayW * 0.5 + displayW * 0.5 + 16;
  const targetX = constrain(max(rightSideX, minRightOfChar1), displayW * 0.5 + 16, width - displayW * 0.5 - 16);

  return { displayW, displayH, groundY, standingCenterY, targetX };
}

function getNextStageBrickFloorMetrics() {
  const floorH = max(84, floor(height * 0.22));
  const floorTopY = height - floorH;
  const brickH = floorH / BRICK_ROW_COUNT;
  const brickW = max(68, floor(brickH * 2.25));
  const mortar = max(2.5, floor(brickH * 0.09));
  return { floorH, floorTopY, brickH, brickW, mortar };
}

function getStageSidekickMetrics() {
  const isCrouching = stageCrouchTimer > 0;
  const sheetW = isCrouching ? SIDEKICK_CROUCH_SHEET_WIDTH : SIDEKICK1_SHEET_WIDTH;
  const sheetH = isCrouching ? SIDEKICK_CROUCH_SHEET_HEIGHT : SIDEKICK1_SHEET_HEIGHT;
  const frameCount = isCrouching ? SIDEKICK_CROUCH_FRAME_COUNT : SIDEKICK1_FRAME_COUNT;
  const baseFrameW = sheetW / frameCount;
  const baseFrameH = sheetH;
  const visScale = constrain(min(width / 640, height / 360), 1.0, 1.95);
  const displayW = baseFrameW * visScale;
  const displayH = baseFrameH * visScale;
  const { floorTopY } = getNextStageBrickFloorMetrics();
  const standingCenterY = floorTopY - displayH * 0.5;
  const minX = displayW * 0.5 + 16;
  const maxX = width - displayW * 0.5 - 16;

  return { displayW, displayH, floorTopY, standingCenterY, minX, maxX, isCrouching };
}

function spawnStageSidekick() {
  const m = getStageSidekickMetrics();
  stageSidekick = {
    active: true,
    x: constrain(width * 0.22, m.minX, m.maxX),
    y: m.standingCenterY,
    vx: 0,
    vy: 0,
    isJumping: false,
    facing: 1,
    isMoving: false
  };
}

function updateStageSidekick() {
  if (stageCrouchTimer > 0) {
    stageCrouchTimer--;
  }

  const m = getStageSidekickMetrics();

  if (!stageSidekick.active) {
    spawnStageSidekick();
  }

  if (stageSidekick.x === 0 && stageSidekick.y === 0) {
    stageSidekick.x = constrain(width * 0.22, m.minX, m.maxX);
    stageSidekick.y = m.standingCenterY;
  }

  if (stageActiveQuestion || stageFailedVisible) {
    stageSidekick.vx = 0;
    stageSidekick.isMoving = false;
    stageSidekick.y = m.standingCenterY;
    touchJumpQueued = false;
    return;
  }

  const moveSpeed = max(3.8, width * 0.0048);
  const pressingLeft = keyIsDown(LEFT_ARROW) || keyIsDown(65) || touchHeldLeft;
  const pressingRight = keyIsDown(RIGHT_ARROW) || keyIsDown(68) || touchHeldRight;
  const pressingUp = keyIsDown(UP_ARROW) || keyIsDown(87) || touchJumpQueued;
  touchJumpQueued = false;

  stageSidekick.vx = 0;
  stageSidekick.isMoving = false;

  if (pressingLeft) {
    stageSidekick.facing = -1;
    if (!pressingRight && stageSidekick.x > m.minX) {
      stageSidekick.vx = -moveSpeed;
      stageSidekick.isMoving = true;
    }
  }

  if (pressingRight) {
    stageSidekick.facing = 1;
    if (!pressingLeft && stageSidekick.x < m.maxX) {
      stageSidekick.vx = moveSpeed;
      stageSidekick.isMoving = true;
    }
  }

  stageSidekick.x = constrain(stageSidekick.x + stageSidekick.vx, m.minX, m.maxX);

  if (pressingUp && !stageSidekick.isJumping) {
    stageSidekick.vy = -max(11.5, height * 0.0175);
    stageSidekick.isJumping = true;
  }

  if (stageSidekick.isJumping) {
    const gravity = max(0.55, height * 0.00085);
    stageSidekick.vy += gravity;
    stageSidekick.y += stageSidekick.vy;

    if (stageSidekick.y >= m.standingCenterY) {
      stageSidekick.y = m.standingCenterY;
      stageSidekick.vy = 0;
      stageSidekick.isJumping = false;
    }
  } else {
    stageSidekick.y = m.standingCenterY;
  }
}

// 更新上方掉落的牙齒與炸彈，並偵測配角碰撞
function updateFallingItemsAndCollisions() {
  if (stageActiveQuestion || stageFailedVisible) {
    return;
  }

  if (frameCount >= nextSpawnFrame && fallingItems.length < 7) {
    spawnFallingItem();
    nextSpawnFrame = frameCount + floor(random(34, 62));
  }

  const m = getStageSidekickMetrics();
  const hitHalfW = m.displayW * 0.36;
  const hitHalfH = m.displayH * 0.42;

  for (let i = fallingItems.length - 1; i >= 0; i--) {
    const item = fallingItems[i];
    item.y += item.vy;
    item.rot += item.vRot;

    const dx = abs(item.x - stageSidekick.x);
    const dy = abs(item.y - stageSidekick.y);
    const hitSidekick = dx <= hitHalfW + item.r * 0.65 && dy <= hitHalfH + item.r * 0.65;

    if (hitSidekick) {
      fallingItems.splice(i, 1);

      if (item.kind === 'bomb') {
        starScore = max(0, starScore - 1);
        stageCrouchTimer = 42;
        shakeFramesRemaining = 20;
        shakeMagnitude = 12;

        if (starScore <= 0) {
          stageFailedVisible = true;
          fallingItems = [];
          return;
        }
      } else {
        stageActiveQuestion = popUniqueStageQuestion();
        stageAnswerState = null;
        return;
      }
      continue;
    }

    if (item.y - item.r > m.floorTopY + 12) {
      fallingItems.splice(i, 1);
    }
  }
}

// 繪製與起始畫面同風格的掉落牙齒
function drawFallingToothItem(item) {
  push();
  translate(item.x, item.y);
  rotate(item.rot);
  const ps = max(1.8, item.r / 15);
  scale(1.12, 1.42);

  fill(248, 250, 253);
  stroke(38, 44, 58);
  strokeWeight(max(2.0, ps * 1.15));
  strokeJoin(ROUND);
  drawToothShapePath(ps);

  noStroke();
  fill(212, 222, 236, 175);
  ellipse(5.8 * ps, -1.0 * ps, 6.2 * ps, 15.0 * ps);
  ellipse(0, 8.2 * ps, 11.5 * ps, 4.2 * ps);

  fill(255, 255, 255, 210);
  ellipse(-4.6 * ps, -5.2 * ps, 5.6 * ps, 7.2 * ps);

  noFill();
  stroke(38, 44, 58);
  strokeWeight(max(2.0, ps * 1.15));
  strokeJoin(ROUND);
  drawToothShapePath(ps);

  textAlign(CENTER, CENTER);
  textStyle(BOLD);
  textSize(ps * 7.6);
  stroke(38, 44, 58);
  strokeWeight(max(2.0, ps * 1.1));
  fill(242, 118, 96);
  text(item.label, 0, ps * -1.4);

  pop();
}

// 繪製掉落炸彈
function drawFallingBombItem(item) {
  push();
  translate(item.x, item.y);
  rotate(item.rot);
  const r = item.r;

  noFill();
  stroke(75, 55, 38);
  strokeWeight(3);
  arc(r * 0.25, -r * 0.95, r * 0.65, r * 0.65, PI * 0.85, TWO_PI * 0.95);

  const sparkPulse = 6 + sin(frameCount * 0.45) * 3;
  noStroke();
  fill(255, 210, 50);
  ellipse(r * 0.56, -r * 1.08, sparkPulse, sparkPulse);
  fill(255, 95, 45);
  ellipse(r * 0.56, -r * 1.08, sparkPulse * 0.5, sparkPulse * 0.5);

  fill(36, 42, 54);
  stroke(22, 26, 34);
  strokeWeight(2.5);
  ellipse(0, 0, r * 1.85, r * 1.85);

  noStroke();
  fill(255, 255, 255, 70);
  ellipse(-r * 0.35, -r * 0.35, r * 0.45, r * 0.32);

  fill(255, 110, 95);
  textAlign(CENTER, CENTER);
  textStyle(BOLD);
  textSize(max(14, r * 0.72));
  text('!', 0, 2);

  pop();
}

function drawStageSidekick() {
  push();

  const m = getStageSidekickMetrics();
  const jumpHeight = max(0, m.standingCenterY - stageSidekick.y);
  const shadowScale = constrain(1 - jumpHeight / max(120, height * 0.25), 0.35, 1.0);

  noStroke();
  fill(20, 35, 55, 85 * shadowScale);
  ellipse(stageSidekick.x, m.floorTopY + 2, m.displayW * 0.72 * shadowScale, max(6, m.displayH * 0.1 * shadowScale));

  imageMode(CENTER);

  if (m.isCrouching && sidekickCrouchLoaded && sidekickCrouchImg && sidekickCrouchImg.width > 0) {
    const srcFrameW = sidekickCrouchImg.width / SIDEKICK_CROUCH_FRAME_COUNT;
    const srcFrameH = sidekickCrouchImg.height;
    const currentFrame = floor(frameCount / 8) % SIDEKICK_CROUCH_FRAME_COUNT;
    const sx = currentFrame * srcFrameW;

    translate(stageSidekick.x, stageSidekick.y);
    if (stageSidekick.facing === -1) {
      scale(-1, 1);
    }
    image(sidekickCrouchImg, 0, 0, m.displayW, m.displayH, sx, 0, srcFrameW, srcFrameH);
  } else if (sidekick1Loaded && sidekick1Img && sidekick1Img.width > 0) {
    const srcFrameW = sidekick1Img.width / SIDEKICK1_FRAME_COUNT;
    const srcFrameH = sidekick1Img.height;
    const currentFrame = stageSidekick.isMoving || stageSidekick.isJumping
      ? floor(frameCount / 8) % SIDEKICK1_FRAME_COUNT
      : 0;
    const sx = currentFrame * srcFrameW;

    translate(stageSidekick.x, stageSidekick.y);
    if (stageSidekick.facing === -1) {
      scale(-1, 1);
    }
    image(sidekick1Img, 0, 0, m.displayW, m.displayH, sx, 0, srcFrameW, srcFrameH);
  } else {
    rectMode(CENTER);
    fill(255, 250, 220, 240);
    stroke(38, 52, 74);
    strokeWeight(2);
    rect(stageSidekick.x, stageSidekick.y, max(120, m.displayW), max(64, m.displayH), 10);

    noStroke();
    fill(38, 52, 74);
    textSize(13);
    text(m.isCrouching ? '配角蹲下' : '配角', stageSidekick.x, stageSidekick.y);
  }

  pop();
}

// 繪製碰到牙齒時彈出的題目面板（牙齒選擇題 / 台灣健保洗牙是非題 ○×）
function drawStageQuestionPanel() {
  if (!stageActiveQuestion || stageFailedVisible) return;

  push();
  stageMcqRects = [];
  stageTfRects = { circle: null, cross: null, next: null };

  const q = stageActiveQuestion;
  const panelW = min(560, max(340, width * 0.54), width - 36);
  const innerW = panelW - 44;

  const qLines = wrapTextToLines(q.prompt, innerW - 20, 16, true);
  const promptH = max(54, qLines.length * 23 + 18);

  let bodyH = 0;
  if (q.type === 'mcq') {
    bodyH = q.options.length * 44 + (q.options.length - 1) * 8;
  } else {
    bodyH = 48;
  }

  let tipLines = [];
  let tipH = 0;
  let nextBtnH = 0;
  if (stageAnswerState) {
    const verdict = stageAnswerState.isCorrect ? '答對了！' : '答錯了！';
    tipLines = wrapTextToLines(`${verdict}${q.tip}`, innerW - 20, 14.5, true);
    tipH = max(48, tipLines.length * 21 + 16);
    nextBtnH = 38;
  }

  const gapY = 12;
  let panelH = 22 + promptH + gapY + bodyH + 22;
  if (stageAnswerState) {
    panelH += gapY + tipH + gapY + nextBtnH;
  }
  panelH = min(panelH, height - 36);

  const panelX = width * 0.5;
  const panelY = height * 0.45;
  const panelTop = panelY - panelH * 0.5;

  const promptCenterY = panelTop + 22 + promptH * 0.5;
  const bodyTopY = promptCenterY + promptH * 0.5 + gapY;

  rectMode(CENTER);
  noStroke();
  fill(20, 35, 55, 75);
  rect(panelX, panelY + 4, panelW, panelH, 12);

  fill(255, 255, 255, 254);
  stroke(38, 52, 74);
  strokeWeight(2.5);
  rect(panelX, panelY, panelW, panelH, 12);

  fill(245, 249, 254);
  stroke(80, 102, 132);
  strokeWeight(1.5);
  rect(panelX, promptCenterY, innerW, promptH, 8);

  noStroke();
  fill(26, 40, 62);
  textAlign(CENTER, CENTER);
  textStyle(BOLD);
  textSize(16);
  const pStartY = promptCenterY - ((qLines.length - 1) * 23) * 0.5;
  for (let i = 0; i < qLines.length; i++) {
    text(qLines[i], panelX, pStartY + i * 23);
  }

  if (q.type === 'mcq') {
    const optH = 44;
    const optGap = 8;
    for (let i = 0; i < q.options.length; i++) {
      const cy = bodyTopY + optH * 0.5 + i * (optH + optGap);
      const rectObj = { x: panelX, y: cy, w: innerW, h: optH, index: i };
      stageMcqRects.push(rectObj);

      const isHover = isPointInsideRect(mouseX, mouseY, rectObj);

      let fillCol = isHover ? color(220, 236, 255) : color(250, 252, 255);
      let strokeCol = color(58, 84, 118);
      if (stageAnswerState) {
        if (i === q.answer) {
          fillCol = color(214, 248, 228);
          strokeCol = color(30, 150, 82);
        } else if (i === stageAnswerState.chosen && !stageAnswerState.isCorrect) {
          fillCol = color(254, 222, 220);
          strokeCol = color(205, 58, 52);
        }
      }

      stroke(strokeCol);
      strokeWeight(2);
      fill(fillCol);
      rect(rectObj.x, rectObj.y, rectObj.w, rectObj.h, 8);

      noStroke();
      fill(28, 42, 62);
      textSize(15);
      text(`${String.fromCharCode(65 + i)}. ${q.options[i]}`, rectObj.x, rectObj.y + 1);
    }
  } else {
    const btnW = (innerW - 16) * 0.5;
    const btnH = 48;
    const btnY = bodyTopY + btnH * 0.5;
    const circleX = panelX - btnW * 0.5 - 8;
    const crossX = panelX + btnW * 0.5 + 8;

    stageTfRects.circle = { x: circleX, y: btnY, w: btnW, h: btnH };
    stageTfRects.cross = { x: crossX, y: btnY, w: btnW, h: btnH };

    const hoverCircle = isPointInsideRect(mouseX, mouseY, stageTfRects.circle);
    const hoverCross = isPointInsideRect(mouseX, mouseY, stageTfRects.cross);

    let circleFill = hoverCircle ? color(62, 188, 122) : color(38, 162, 98);
    if (stageAnswerState && stageAnswerState.chosen === 'O') {
      circleFill = stageAnswerState.isCorrect ? color(32, 168, 92) : color(218, 68, 62);
    }
    stroke(25, 95, 60);
    strokeWeight(2);
    fill(circleFill);
    rect(circleX, btnY, btnW, btnH, 8);

    noStroke();
    fill(255, 255, 255);
    textSize(22);
    text('○', circleX, btnY + 1);

    let crossFill = hoverCross ? color(238, 92, 84) : color(212, 68, 62);
    if (stageAnswerState && stageAnswerState.chosen === 'X') {
      crossFill = stageAnswerState.isCorrect ? color(32, 168, 92) : color(218, 68, 62);
    }
    stroke(125, 38, 36);
    strokeWeight(2);
    fill(crossFill);
    rect(crossX, btnY, btnW, btnH, 8);

    noStroke();
    fill(255, 255, 255);
    textSize(22);
    text('×', crossX, btnY + 1);
  }

  if (stageAnswerState) {
    const tipY = bodyTopY + bodyH + gapY + tipH * 0.5;
    const nextY = tipY + tipH * 0.5 + gapY + nextBtnH * 0.5;
    const nextW = 160;
    const nextBtnLabel = stageAnsweredCount >= NEXT_STAGE_TARGET_ANSWERS ? '前往結算' : '繼續闖關';
    stageTfRects.next = { x: panelX, y: nextY, w: nextW, h: nextBtnH };

    fill(stageAnswerState.isCorrect ? color(242, 253, 246) : color(254, 244, 244));
    stroke(stageAnswerState.isCorrect ? color(34, 154, 88) : color(205, 65, 60));
    strokeWeight(1.8);
    rect(panelX, tipY, innerW, tipH, 8);

    noStroke();
    fill(stageAnswerState.isCorrect ? color(20, 120, 62) : color(185, 42, 38));
    textSize(14.5);
    const tStartY = tipY - ((tipLines.length - 1) * 21) * 0.5;
    for (let i = 0; i < tipLines.length; i++) {
      text(tipLines[i], panelX, tStartY + i * 21);
    }

    const hoverNext = isPointInsideRect(mouseX, mouseY, stageTfRects.next);

    stroke(25, 65, 115);
    strokeWeight(1.8);
    fill(hoverNext ? color(65, 152, 245) : color(35, 122, 218));
    rect(panelX, nextY, nextW, nextBtnH, 8);

    noStroke();
    fill(255, 255, 255);
    textSize(15);
    text(nextBtnLabel, panelX, nextY + 1);
  }

  pop();
}

// 星星扣完時顯示「挑戰失敗」與「返回頁面」按鈕
function drawStageFailedScreen() {
  if (!stageFailedVisible) return;

  push();
  noStroke();
  fill(22, 18, 26, 150);
  rectMode(CORNER);
  rect(0, 0, width, height);

  const boxW = min(420, width - 40);
  const boxH = 220;
  const boxX = width * 0.5;
  const boxY = height * 0.48;

  rectMode(CENTER);
  fill(255, 255, 255, 254);
  stroke(195, 52, 48);
  strokeWeight(2.5);
  rect(boxX, boxY, boxW, boxH, 14);

  noStroke();
  fill(195, 46, 42);
  textAlign(CENTER, CENTER);
  textStyle(BOLD);
  textSize(26);
  text('挑戰失敗', boxX, boxY - 46);

  fill(62, 74, 92);
  textSize(15);
  text('星星已全部扣完！', boxX, boxY - 8);

  const btnW = 160;
  const btnH = 42;
  const btnY = boxY + 56;
  stageFailReturnBtn = { x: boxX, y: btnY, w: btnW, h: btnH };

  const hoverReturn = isPointInsideRect(mouseX, mouseY, stageFailReturnBtn);

  stroke(25, 65, 115);
  strokeWeight(1.8);
  fill(hoverReturn ? color(65, 152, 245) : color(35, 122, 218));
  rect(boxX, btnY, btnW, btnH, 8);

  noStroke();
  fill(255, 255, 255);
  textSize(15);
  text('返回頁面', boxX, btnY + 1);

  pop();
}

// 繪製單顆金色星星（支援縮放與透明度）
function drawStarShape(cx, cy, outerR, innerR, scaleVal, alphaVal = 255) {
  if (scaleVal <= 0.01) return;
  push();
  translate(cx, cy);
  scale(scaleVal);

  noStroke();
  fill(255, 224, 90, alphaVal * 0.35);
  ellipse(0, 0, outerR * 2.5, outerR * 2.5);

  stroke(168, 108, 12, alphaVal);
  strokeWeight(2);
  fill(255, 208, 42, alphaVal);
  beginShape();
  for (let i = 0; i < 10; i++) {
    const angle = -HALF_PI + (i * PI) / 5;
    const r = i % 2 === 0 ? outerR : innerR;
    vertex(cos(angle) * r, sin(angle) * r);
  }
  endShape(CLOSE);
  pop();
}

// 繪製四角閃耀星芒（對照附圖寶箱左上與右上角的金色四角星）
function drawFourPointSparkle(cx, cy, r, alphaVal = 255) {
  push();
  translate(cx, cy);
  noStroke();
  fill(255, 224, 58, alphaVal);
  beginShape();
  vertex(0, -r);
  quadraticVertex(r * 0.14, -r * 0.14, r, 0);
  quadraticVertex(r * 0.14, r * 0.14, 0, r);
  quadraticVertex(-r * 0.14, r * 0.14, -r, 0);
  quadraticVertex(-r * 0.14, -r * 0.14, 0, -r);
  endShape(CLOSE);
  pop();
}

// 繪製寶箱圖示（對照附圖紅底＋金框＋圓拱上蓋＋中央鎖孔＋發光效果）
function drawTreasureChest(cx, cy, w, h, popScale, openAmount) {
  if (popScale <= 0.01) return;
  push();
  translate(cx, cy);
  scale(popScale);

  const s = min(w, h) / 130;
  scale(s);

  const glowPulse = 1 + sin(frameCount * 0.12) * 0.09;
  noStroke();
  fill(255, 218, 72, 42);
  ellipse(0, 0, 230 * glowPulse, 185 * glowPulse);
  fill(255, 234, 125, 68);
  ellipse(0, 0, 175 * glowPulse, 140 * glowPulse);
  fill(255, 246, 178, 92);
  ellipse(0, 0, 126 * glowPulse, 102 * glowPulse);

  const sparkPulse = 0.88 + sin(frameCount * 0.14) * 0.16;
  drawFourPointSparkle(-86, -42, 16 * sparkPulse, 240);
  drawFourPointSparkle(-62, -68, 13 * sparkPulse, 230);
  drawFourPointSparkle(68, -44, 15 * sparkPulse, 240);
  drawFourPointSparkle(90, -68, 13 * sparkPulse, 230);
  drawFourPointSparkle(98, -28, 14 * sparkPulse, 240);

  fill(8, 12, 24, 120);
  ellipse(2, 62, 145, 26);

  const redMain = color(156, 20, 32);
  const redSide = color(122, 14, 24);
  const goldLight = color(252, 202, 68);
  const goldMid = color(236, 176, 42);
  const goldDark = color(196, 138, 26);
  const rivetCol = color(198, 140, 28);

  noStroke();
  fill(goldMid);
  beginShape();
  vertex(-68, -8);
  vertex(22, 6);
  vertex(22, 60);
  vertex(-68, 44);
  endShape(CLOSE);

  fill(goldDark);
  beginShape();
  vertex(22, 6);
  vertex(68, -10);
  vertex(68, 42);
  vertex(22, 60);
  endShape(CLOSE);

  fill(redMain);
  beginShape();
  vertex(-57, 4);
  vertex(-31, 8);
  vertex(-31, 41);
  vertex(-57, 36);
  endShape(CLOSE);

  beginShape();
  vertex(-13, 11);
  vertex(12, 15);
  vertex(12, 48);
  vertex(-13, 44);
  endShape(CLOSE);

  fill(redSide);
  beginShape();
  vertex(31, 13);
  vertex(58, 3);
  vertex(58, 36);
  vertex(31, 47);
  endShape(CLOSE);

  fill(rivetCol);
  ellipse(-63, 2, 3.2, 3.2);
  ellipse(-63, 21, 3.2, 3.2);
  ellipse(-63, 39, 3.2, 3.2);
  ellipse(17, 14, 3.2, 3.2);
  ellipse(17, 33, 3.2, 3.2);
  ellipse(17, 52, 3.2, 3.2);
  ellipse(63, -2, 3.2, 3.2);
  ellipse(63, 18, 3.2, 3.2);
  ellipse(63, 38, 3.2, 3.2);

  if (openAmount > 0.04) {
    fill(255, 242, 130, 235 * openAmount);
    beginShape();
    vertex(-62, -8);
    vertex(22, 6);
    vertex(62, -10);
    vertex(22, -22);
    endShape(CLOSE);
  }

  push();
  translate(0, -openAmount * 22);
  rotate(-openAmount * 0.14);

  fill(goldLight);
  beginShape();
  vertex(-68, -8);
  bezierVertex(-68, -48, -32, -56, -12, -52);
  vertex(44, -42);
  bezierVertex(64, -38, 68, -22, 68, -10);
  vertex(22, 6);
  vertex(-68, -8);
  endShape(CLOSE);

  fill(redMain);
  beginShape();
  vertex(-57, -11);
  bezierVertex(-56, -40, -34, -46, -24, -44);
  vertex(-24, -6);
  endShape(CLOSE);

  fill(redMain);
  beginShape();
  vertex(-12, -4);
  bezierVertex(-10, -34, 12, -38, 22, -36);
  vertex(22, 1);
  endShape(CLOSE);

  fill(redSide);
  beginShape();
  vertex(31, -2);
  bezierVertex(32, -26, 56, -28, 58, -10);
  vertex(31, 0);
  endShape(CLOSE);

  fill(goldMid);
  beginShape();
  vertex(-68, -11);
  vertex(22, 3);
  vertex(22, 9);
  vertex(-68, -5);
  endShape(CLOSE);

  fill(goldDark);
  beginShape();
  vertex(22, 3);
  vertex(68, -13);
  vertex(68, -7);
  vertex(22, 9);
  endShape(CLOSE);

  pop();

  push();
  translate(-22, 8);
  fill(goldDark);
  ellipse(1, 3, 21, 29);
  fill(goldLight);
  ellipse(0, 2, 20, 28);

  fill(34, 24, 16);
  ellipse(0, -2, 8.5, 8.5);
  beginShape();
  vertex(-2.6, 0);
  vertex(2.6, 0);
  vertex(4.2, 10);
  vertex(-4.2, 10);
  endShape(CLOSE);
  pop();

  pop();
}

// 繪製寶箱打開後彈出的卡片（放大顯示、不發光、上下柔和移動）
function drawRevealedRewardCard(cx, cy, cardName, popScale, enableBob = true) {
  if (popScale <= 0.01) return;
  push();
  const floatOffsetY = enableBob ? sin(frameCount * 0.09) * 8 : 0;
  translate(cx, cy + floatOffsetY);
  scale(popScale);
  rectMode(CENTER);

  const cardW = min(350, max(255, width * 0.34), width - 36);
  const cardH = min(420, max(305, height * 0.52), height - 110);

  noStroke();
  fill(5, 8, 18, 125);
  rect(5, 10, cardW, cardH, 18);

  fill(255, 255, 255);
  stroke(46, 62, 90);
  strokeWeight(3.5);
  rect(0, 0, cardW, cardH, 18);

  const entry = rewardCardImages[cardName];
  if (entry && entry.loaded && entry.img && entry.img.width > 0) {
    const imgPad = 16;
    const maxImgW = cardW - imgPad * 2;
    const maxImgH = cardH - 82;
    const aspect = entry.img.width / entry.img.height;
    let drawW = maxImgW;
    let drawH = drawW / aspect;
    if (drawH > maxImgH) {
      drawH = maxImgH;
      drawW = drawH * aspect;
    }
    imageMode(CENTER);
    image(entry.img, 0, -16, drawW, drawH);
  } else {
    fill(244, 248, 254);
    stroke(120, 145, 180);
    strokeWeight(2);
    rect(0, -18, cardW - 32, cardH - 96, 14);

    noStroke();
    fill(236, 174, 24);
    textSize(42);
    text('★', 0, -64);

    fill(30, 52, 82);
    textStyle(BOLD);
    textSize(28);
    text(cardName, 0, -6);
  }

  const labelStr = `獲得卡片：${cardName}`;
  let labelSize = 21;
  textStyle(BOLD);
  textSize(labelSize);
  while (textWidth(labelStr) > cardW - 28 && labelSize > 13) {
    labelSize -= 0.5;
    textSize(labelSize);
  }
  fill(34, 54, 84);
  noStroke();
  textAlign(CENTER, CENTER);
  text(labelStr, 0, cardH * 0.5 - 28);

  pop();
}

// 繪製結算畫面牙齒形狀的按鈕（「再玩一次」、「回初始頁面」）
function drawSettlementToothButton(cx, cy, ps, labelLines, isHover) {
  push();
  translate(cx, cy);
  const hoverScale = isHover ? 1.07 : 1.0;
  scale(hoverScale);

  const scaleX = 1.56;
  const scaleY = 1.48;
  const safeMaxTextW = 19.5 * ps * scaleX * 0.84;
  const safeMaxTextH = 18.0 * ps * scaleY * 0.72;

  push();
  scale(scaleX, scaleY);

  noStroke();
  fill(6, 10, 22, 135);
  ellipse(0, 12.6 * ps, 15.0 * ps, 3.8 * ps);

  fill(isHover ? color(255, 252, 232) : color(248, 250, 253));
  stroke(38, 44, 58);
  strokeWeight(max(2.4, ps * 1.2));
  strokeJoin(ROUND);
  drawToothShapePath(ps);

  noStroke();
  fill(212, 222, 236, 175);
  ellipse(5.8 * ps, -1.0 * ps, 6.2 * ps, 15.0 * ps);
  ellipse(0, 8.2 * ps, 11.5 * ps, 4.2 * ps);

  fill(255, 255, 255, 210);
  ellipse(-4.6 * ps, -5.2 * ps, 5.6 * ps, 7.2 * ps);

  noFill();
  stroke(38, 44, 58);
  strokeWeight(max(2.4, ps * 1.2));
  strokeJoin(ROUND);
  drawToothShapePath(ps);
  pop();

  const lines = Array.isArray(labelLines) ? labelLines : [labelLines];
  let fSize = max(18, ps * 4.4);
  textAlign(CENTER, CENTER);
  textStyle(BOLD);

  while (fSize > 11) {
    textSize(fSize);
    let widest = 0;
    for (let i = 0; i < lines.length; i++) {
      widest = max(widest, textWidth(lines[i]));
    }
    const lineStep = fSize * 1.18;
    const totalH = lineStep * lines.length;
    if (widest <= safeMaxTextW && totalH <= safeMaxTextH) {
      break;
    }
    fSize -= 0.5;
  }

  textSize(fSize);
  const lineStep = fSize * 1.18;
  const startY = -ps * 1.8 - ((lines.length - 1) * lineStep) * 0.5;

  stroke(38, 44, 58);
  strokeWeight(max(2.6, fSize * 0.16));
  fill(242, 118, 96);
  for (let i = 0; i < lines.length; i++) {
    text(lines[i], 0, startY + i * lineStep);
  }

  pop();
}

// 第四個頁面作答完成後的結算畫面（深色背景）
function drawAfterStageScene() {
  cursor(ARROW);
  push();
  colorMode(RGB, 255);

  background(18, 24, 42);
  noStroke();
  fill(26, 36, 62, 180);
  rectMode(CORNER);
  rect(0, 0, width, height * 0.55);

  for (let i = 0; i < 18; i++) {
    const sx = ((i * 197 + 43) % max(1, width));
    const sy = ((i * 131 + 29) % max(1, floor(height * 0.85)));
    const tw = 110 + sin(frameCount * 0.06 + i) * 90;
    fill(220, 232, 255, tw);
    ellipse(sx, sy, 2.5, 2.5);
  }

  settlementButtons = { retry: null, home: null };

  const elapsed = max(0, frameCount - settlementStartFrame);
  const totalStars = max(0, starScore);
  const starStepFrames = 14;
  const allStarsPopFinishedFrame = totalStars * starStepFrames + 10;
  const starMoveDuration = 22;
  const starArrivedFrame = allStarsPopFinishedFrame + starMoveDuration;

  const chestPopStartFrame = starArrivedFrame + 6;
  const chestPopDuration = 16;
  const chestOpenStartFrame = chestPopStartFrame + chestPopDuration;
  const chestOpenDuration = 18;
  const cardPopStartFrame = chestOpenStartFrame + chestOpenDuration;
  const cardPopDuration = 18;

  const cardShownFrame = cardPopStartFrame + cardPopDuration;
  const holdThreeSecondsFrames = 180;
  const relocateStartFrame = cardShownFrame + holdThreeSecondsFrames;
  const relocateDuration = 28;
  const relocateDoneFrame = relocateStartFrame + relocateDuration;

  const toothRiseStartFrame = relocateDoneFrame + 4;
  const toothRiseDuration = 24;

  const combinedCorrect = mouthCorrectCount + stageCorrectCount;
  const combinedTotal = mouthAnsweredCount + stageAnsweredCount;

  const topBoxW = min(460, width - 36);
  const topBoxH = 58;
  const topBoxX = width * 0.5;
  const topBoxY = 18 + topBoxH * 0.5;

  rectMode(CENTER);
  noStroke();
  fill(8, 12, 24, 140);
  rect(topBoxX, topBoxY + 4, topBoxW, topBoxH, 12);

  fill(32, 42, 70, 245);
  stroke(245, 196, 66);
  strokeWeight(2.2);
  rect(topBoxX, topBoxY, topBoxW, topBoxH, 12);

  noStroke();
  fill(255, 248, 225);
  textAlign(CENTER, CENTER);
  textStyle(BOLD);
  textSize(20);
  text(`答對題數：${combinedCorrect} / ${combinedTotal} 題`, topBoxX, topBoxY + 1);

  const starRowY = topBoxY + topBoxH * 0.5 + 28;
  const starSpacing = min(38, max(24, (width - 80) / max(1, totalStars)));
  const starRowStartX = width * 0.5 - ((totalStars - 1) * starSpacing) * 0.5;

  for (let i = 0; i < totalStars; i++) {
    const sStart = i * starStepFrames;
    if (elapsed < sStart) continue;

    const sLocal = elapsed - sStart;
    let popScale = 1.0;
    if (sLocal < starStepFrames * 0.5) {
      const t = sLocal / (starStepFrames * 0.5);
      popScale = lerp(0.2, 1.65, t);
    } else if (sLocal < starStepFrames) {
      const t = (sLocal - starStepFrames * 0.5) / (starStepFrames * 0.5);
      popScale = lerp(1.65, 1.0, t);
    }

    const rowX = starRowStartX + i * starSpacing;
    const popCenterY = height * 0.45;

    const moveT = constrain((elapsed - allStarsPopFinishedFrame) / starMoveDuration, 0, 1);
    const easedMoveT = 1 - pow(1 - moveT, 3);

    const curY = lerp(popCenterY, starRowY, easedMoveT);
    drawStarShape(rowX, curY, 14, 6.5, popScale, 255);
  }

  if (elapsed >= chestPopStartFrame) {
    const rawChestT = constrain((elapsed - chestPopStartFrame) / chestPopDuration, 0, 1);
    chestPopProgress = 1 - pow(1 - rawChestT, 3) * (1 - 0.15 * sin(rawChestT * PI));
    chestOpenAnim = constrain((elapsed - chestOpenStartFrame) / chestOpenDuration, 0, 1);
    const rawCardT = constrain((elapsed - cardPopStartFrame) / cardPopDuration, 0, 1);
    cardPopProgress = 1 - pow(1 - rawCardT, 3);

    const relocateT = constrain((elapsed - relocateStartFrame) / relocateDuration, 0, 1);
    const easedRelocate = 1 - pow(1 - relocateT, 3);

    const initialCenterY = max(starRowY + 145, height * 0.53);
    const hasCard = elapsed >= cardPopStartFrame && cardPopProgress > 0.02;

    const initChestX = hasCard ? width * 0.5 - min(230, width * 0.25) : width * 0.5;
    const initChestY = hasCard ? initialCenterY + 34 : initialCenterY;
    const initChestScale = chestPopProgress * (hasCard ? 0.96 : 1.15);

    const initCardX = width * 0.5 + min(92, width * 0.09);
    const initCardY = initialCenterY - 12;
    const initCardScale = cardPopProgress * 1.15;

    const cornerChestX = min(135, max(92, width * 0.13));
    const cornerChestY = max(135, starRowY + 72);
    const cornerChestScale = 0.72;

    const cornerCardX = width - min(125, max(86, width * 0.12));
    const cornerCardY = max(155, starRowY + 92);
    const cornerCardScale = 0.48;

    const curChestX = lerp(initChestX, cornerChestX, easedRelocate);
    const curChestY = lerp(initChestY, cornerChestY, easedRelocate);
    const curChestScale = lerp(initChestScale, cornerChestScale, easedRelocate);

    drawTreasureChest(curChestX, curChestY, 126, 98, curChestScale, chestOpenAnim);

    if (hasCard) {
      const curCardX = lerp(initCardX, cornerCardX, easedRelocate);
      const curCardY = lerp(initCardY, cornerCardY, easedRelocate);
      const curCardScale = lerp(initCardScale, cornerCardScale, easedRelocate);
      const allowBob = relocateT < 0.15;
      drawRevealedRewardCard(curCardX, curCardY, revealedCardName, curCardScale, allowBob);
    }
  }

  if (elapsed >= toothRiseStartFrame) {
    const riseT = constrain((elapsed - toothRiseStartFrame) / toothRiseDuration, 0, 1);
    const easedRise = 1 - pow(1 - riseT, 3);

    const ps = max(4.6, min(width, height) / 138);
    const hitW = 34 * ps * 1.56;
    const hitH = 32 * ps * 1.48;

    const midY = max(height * 0.62, starRowY + hitH * 0.65 + 48);
    const targetY = min(midY, height - hitH * 0.55 - 16);
    const startY = height + hitH;
    const baseY = lerp(startY, targetY, easedRise);

    const movePhase = max(0, elapsed - toothRiseStartFrame - toothRiseDuration * 0.5) * 0.065;
    const driftX = sin(movePhase) * 14;
    const bobRetryY = sin(movePhase * 1.35) * 5;
    const bobHomeY = cos(movePhase * 1.35) * 5;

    const gapX = max(hitW * 1.25, 220);
    const retryX = width * 0.5 - gapX * 0.5 + driftX;
    const retryY = baseY + bobRetryY;
    const homeX = width * 0.5 + gapX * 0.5 + driftX;
    const homeY = baseY + bobHomeY;

    settlementButtons.retry = { x: retryX, y: retryY, w: hitW, h: hitH };
    settlementButtons.home = { x: homeX, y: homeY, w: hitW, h: hitH };

    const hoverRetry = isPointInsideRect(mouseX, mouseY, settlementButtons.retry);
    const hoverHome = isPointInsideRect(mouseX, mouseY, settlementButtons.home);

    if (hoverRetry || hoverHome) {
      cursor(HAND);
    }

    drawSettlementToothButton(retryX, retryY, ps, ['再玩', '一次'], hoverRetry);
    drawSettlementToothButton(homeX, homeY, ps, ['回初始', '頁面'], hoverHome);
  }

  drawTouchMoveButtons();
  pop();
}

function spawnCharacter1() {
  const m = getChar1Metrics();
  char1 = {
    active: true,
    x: m.minX,
    y: m.standingCenterY,
    vx: 0,
    vy: 0,
    isJumping: false,
    facing: 1,
    isMoving: false
  };
}

function spawnCharacter2() {
  const m2 = getChar2Metrics(false);
  challengeChoice = 'none';
  char2 = {
    active: true,
    x: m2.targetX,
    y: m2.standingCenterY,
    isCrouching: false
  };
}

// 重置狀態並返回初始頁面
function resetToStartScene() {
  currentScene = 'start';
  showingInstructions = false;
  clearTouchMoveStates();
  challengeChoice = 'none';
  cavityFound = false;
  quizAnswerResult = null;
  currentQuiz = null;
  mouthAnsweredCount = 0;
  mouthCorrectCount = 0;
  starScore = 0;
  shakeFramesRemaining = 0;
  fallingItems = [];
  stageCrouchTimer = 0;
  stageQuestionDeck = [];
  stageActiveQuestion = null;
  stageAnswerState = null;
  stageAnsweredCount = 0;
  stageCorrectCount = 0;
  stageFailedVisible = false;
  chestPopProgress = 0;
  chestOpenAnim = 0;
  cardPopProgress = 0;
  revealedCardName = '';
  char1.active = false;
  char1.isJumping = false;
  char1.isMoving = false;
  char2.active = false;
  char2.isCrouching = false;
  stageSidekick.active = false;
  stageSidekick.isJumping = false;
  stageSidekick.isMoving = false;
  cursor(ARROW);
}

function updateCharacter1() {
  const m = getChar1Metrics();

  if (char1.x === 0 && char1.y === 0) {
    char1.x = m.minX;
    char1.y = m.standingCenterY;
  }

  const moveSpeed = max(3.5, width * 0.0045);
  const pressingLeft = keyIsDown(LEFT_ARROW) || keyIsDown(65) || touchHeldLeft;
  const pressingRight = keyIsDown(RIGHT_ARROW) || keyIsDown(68) || touchHeldRight;
  const pressingUp = keyIsDown(UP_ARROW) || keyIsDown(87) || touchJumpQueued;
  touchJumpQueued = false;

  char1.vx = 0;
  char1.isMoving = false;

  if (pressingLeft) {
    char1.facing = -1;
    if (!pressingRight && char1.x > m.minX) {
      char1.vx = -moveSpeed;
      char1.isMoving = true;
    }
  }

  if (pressingRight) {
    char1.facing = 1;
    if (!pressingLeft && char1.x < m.maxX) {
      char1.vx = moveSpeed;
      char1.isMoving = true;
    }
  }

  char1.x += char1.vx;

  if (char1.x <= m.minX) {
    char1.x = m.minX;
    if (char1.vx < 0) {
      char1.vx = 0;
      char1.isMoving = false;
    }
  }

  if (char1.x >= m.maxX) {
    char1.x = m.maxX;
    if (char1.vx > 0) {
      char1.vx = 0;
      char1.isMoving = false;
    }
  }

  if (pressingUp && !char1.isJumping) {
    char1.vy = -max(11, height * 0.017);
    char1.isJumping = true;
  }

  if (char1.isJumping) {
    const gravity = max(0.55, height * 0.00085);
    char1.vy += gravity;
    char1.y += char1.vy;

    if (char1.y >= m.standingCenterY) {
      char1.y = m.standingCenterY;
      char1.vy = 0;
      char1.isJumping = false;
    }
  } else {
    char1.y = m.standingCenterY;
  }
}

function updateCharacter2() {
  let m2 = getChar2Metrics(char2.isCrouching);
  const c1 = getChar1Metrics();
  const horizontalDist = abs(char2.x - char1.x);
  const proximityThreshold = c1.displayW * 0.5 + m2.displayW * 0.5 + max(75, width * 0.08);
  const isNear = char1.active && horizontalDist <= proximityThreshold;

  if (!isNear) {
    challengeChoice = 'none';
  }

  char2.isCrouching = isNear;
  m2 = getChar2Metrics(char2.isCrouching);
  char2.x = m2.targetX;
  char2.y = m2.standingCenterY;
}

function draw() {
  imageMode(CORNER);

  if (currentScene === 'clinic') {
    if (!char1.active) {
      spawnCharacter1();
    }
    if (!char2.active) {
      spawnCharacter2();
    }
    drawClinicScene();
  } else if (currentScene === 'mouth') {
    drawMouthScene();
  } else if (currentScene === 'next_stage') {
    if (!stageSidekick.active) {
      spawnStageSidekick();
    }
    drawNextStageScene();
  } else if (currentScene === 'after_stage') {
    drawAfterStageScene();
  } else {
    drawStartScene();
  }
}

// 第四個頁面：淺藍色背景，上方掉落牙齒與炸彈，下半部為較低的固定四層咖啡磚頭地板
function drawNextStageScene() {
  cursor(ARROW);
  push();
  colorMode(RGB, 255);

  let shakeOffsetX = 0;
  if (shakeFramesRemaining > 0) {
    shakeOffsetX = sin(shakeFramesRemaining * 1.65) * shakeMagnitude;
    shakeFramesRemaining--;
  }
  translate(shakeOffsetX, 0);

  background(198, 232, 248);

  noStroke();
  fill(178, 222, 244, 140);
  rectMode(CORNER);
  rect(0, height * 0.25, width, height * 0.52);

  const { floorH, floorTopY, brickH, brickW, mortar } = getNextStageBrickFloorMetrics();

  fill(88, 52, 32);
  rect(0, floorTopY, width, floorH);

  stroke(74, 42, 24);
  strokeWeight(2);
  line(0, floorTopY, width, floorTopY);

  for (let r = 0; r < BRICK_ROW_COUNT; r++) {
    const rowY = floorTopY + r * brickH;
    const offsetX = r % 2 === 1 ? -brickW * 0.5 : 0;
    const startCol = floor((offsetX - brickW) / brickW);
    const endCol = ceil((width - offsetX) / brickW) + 1;

    for (let c = startCol; c <= endCol; c++) {
      const bx = c * brickW + offsetX;
      const by = rowY;
      const toneShift = ((r * 7 + c * 13) % 5) - 2;

      const red = constrain(162 + toneShift * 5, 120, 195);
      const green = constrain(96 + toneShift * 4, 68, 125);
      const blue = constrain(58 + toneShift * 3, 38, 82);

      noStroke();
      fill(red, green, blue);
      rect(
        bx + mortar * 0.5,
        by + mortar * 0.5,
        brickW - mortar,
        brickH - mortar,
        3
      );

      fill(red + 26, green + 20, blue + 14, 110);
      rect(
        bx + mortar * 0.5 + 1,
        by + mortar * 0.5 + 1,
        max(0, brickW - mortar - 2),
        max(2, (brickH - mortar) * 0.22),
        2
      );

      fill(red - 30, green - 22, blue - 14, 115);
      rect(
        bx + mortar * 0.5 + 1,
        by + brickH - mortar * 0.5 - max(3, (brickH - mortar) * 0.22),
        max(0, brickW - mortar - 2),
        max(2, (brickH - mortar) * 0.2),
        2
      );
    }
  }

  updateFallingItemsAndCollisions();
  for (let i = 0; i < fallingItems.length; i++) {
    const item = fallingItems[i];
    if (item.kind === 'bomb') {
      drawFallingBombItem(item);
    } else {
      drawFallingToothItem(item);
    }
  }

  updateStageSidekick();
  drawStageSidekick();

  drawNextStageScoreboard();
  drawStageQuestionPanel();
  drawStageFailedScreen();
  drawTouchMoveButtons();

  pop();
}

function drawNextStageScoreboard() {
  push();
  const boardW = 248;
  const boardH = 48;
  const boardX = 24 + boardW * 0.5;
  const boardY = 24 + boardH * 0.5;

  rectMode(CENTER);
  noStroke();
  fill(20, 32, 50, 65);
  rect(boardX, boardY + 3, boardW, boardH, 10);

  fill(255, 255, 255, 245);
  stroke(38, 52, 74);
  strokeWeight(2.2);
  rect(boardX, boardY, boardW, boardH, 10);

  noStroke();
  fill(32, 46, 68);
  textAlign(LEFT, CENTER);
  textStyle(BOLD);
  textSize(14.5);
  text(`星星：${starScore} 顆｜${stageAnsweredCount}/${NEXT_STAGE_TARGET_ANSWERS}題`, boardX - boardW * 0.5 + 12, boardY + 1);

  const displayStars = max(0, starScore);
  const starsText = displayStars > 0 ? '★'.repeat(min(5, displayStars)) : '☆';
  fill(235, 168, 22);
  textAlign(RIGHT, CENTER);
  textSize(16);
  text(starsText, boardX + boardW * 0.5 - 12, boardY + 1);
  pop();
}

// 繪製第一頁「遊戲說明」全黑背景＋白色字體＋下方「返回頁面」按鈕
function drawInstructionsScreen() {
  cursor(ARROW);
  push();
  colorMode(RGB, 255);
  background(0, 0, 0);

  const maxTextW = min(680, width - 56);
  const bodySize = constrain(min(width * 0.036, height * 0.03), 15, 22);
  const lineH = bodySize * 1.65;

  const guideLines = [
    '【遊戲說明】',
    '1. 牙醫室探索：移動角色靠近配角並按下「挑戰」，即可進入大嘴巴尋蛀牙關卡。',
    '2. 放大鏡找蛀牙：移動放大鏡檢查牙齒並回答護牙是非題（○／×），累積星星。',
    '3. 接牙齒閃炸彈：移動並跳躍接住掉落牙齒作答（牙齒名稱、萌發年齡與健保洗牙），避開炸彈。',
    '4. 手機／平板操作：左下「←」與右下「→」可左右移動，同一方向按鈕點兩下可往上跳。',
    '5. 結算開寶箱：完成挑戰後開啟寶箱獲得專屬卡片，並可選擇再玩一次或回初始頁面。'
  ];

  let wrappedAll = [];
  for (let i = 0; i < guideLines.length; i++) {
    const rawLine = guideLines[i];
    const isTitle = i === 0;
    const parts = wrapTextToLines(rawLine, maxTextW, isTitle ? bodySize * 1.25 : bodySize, true);
    for (let j = 0; j < parts.length; j++) {
      wrappedAll.push({ text: parts[j], isTitle });
    }
    if (i === 0) {
      wrappedAll.push({ text: '', isTitle: false });
    }
  }

  const btnW = max(170, min(230, width * 0.28));
  const btnH = max(46, min(58, height * 0.08));
  const blockH = wrappedAll.length * lineH;
  const totalContentH = blockH + 28 + btnH;
  const startY = max(28, (height - totalContentH) * 0.5) + bodySize * 0.5;

  textAlign(CENTER, CENTER);
  textStyle(BOLD);
  noStroke();
  fill(255, 255, 255);

  for (let i = 0; i < wrappedAll.length; i++) {
    const item = wrappedAll[i];
    if (!item.text) continue;
    textSize(item.isTitle ? bodySize * 1.25 : bodySize);
    text(item.text, width * 0.5, startY + i * lineH);
  }

  const backY = startY + blockH + 26 + btnH * 0.5;
  guideBackBtn = { x: width * 0.5, y: backY, w: btnW, h: btnH };

  const hoverBack = isPointInsideRect(mouseX, mouseY, guideBackBtn);
  if (hoverBack) {
    cursor(HAND);
  }

  rectMode(CENTER);
  stroke(255, 255, 255);
  strokeWeight(2.2);
  fill(hoverBack ? color(55, 130, 225) : color(28, 28, 34));
  rect(guideBackBtn.x, guideBackBtn.y, guideBackBtn.w, guideBackBtn.h, 10);

  noStroke();
  fill(255, 255, 255);
  textSize(max(17, min(22, btnH * 0.42)));
  text('返回頁面', guideBackBtn.x, guideBackBtn.y + 1);

  pop();
}

// 計算第一頁「遊戲開始」與下方的「遊戲說明」按鈕位置
function getStartSceneButtonLayout(startCenterY, ps) {
  const startW = max(185, ps * 41);
  const startH = max(54, ps * 12);
  const guideW = max(175, ps * 38);
  const guideH = max(44, ps * 10);
  const gapY = max(26, ps * 5.2);
  const guideCenterY = startCenterY + startH * 0.5 + gapY + guideH * 0.5;

  return {
    start: { x: width * 0.5, y: startCenterY, w: startW, h: startH },
    guide: { x: width * 0.5, y: guideCenterY, w: guideW, h: guideH }
  };
}

function drawStartScene() {
  if (showingInstructions) {
    drawInstructionsScreen();
    return;
  }

  background(20, 50, 100);

  if (bgLoaded && bgImg && bgImg.width > 0) {
    imageMode(CORNER);
    image(bgImg, 0, 0, width, height);
  }

  if (loadFailed) {
    push();
    textAlign(LEFT, TOP);
    fill(255, 230, 120);
    textSize(18);
    text('找不到 Code_Generated_Image 圖片，請確認檔案已上傳且檔名正確', 24, 24);
    pop();
  }

  const pixelSize = max(4, floor(min(width, height) / 145));
  const toothGridW = 24;
  const spacingPx = (toothGridW + 8.5) * pixelSize;
  const totalWidth = spacingPx * (toothLabels.length - 1);
  const startX = width * 0.5 - totalWidth * 0.5;
  const centerY = height * 0.34;

  for (let i = 0; i < toothLabels.length; i++) {
    const tx = startX + spacingPx * i;
    const floatPx = sin(frameCount * 0.06 + i * 0.8) * 2 * pixelSize;
    const ty = centerY + floatPx;
    const label = toothLabels[i];
    drawIllustratedTooth(tx, ty, pixelSize, label);
  }

  const toothBottomY = centerY + 12 * pixelSize * 1.42;
  const btnFloatY = sin(frameCount * 0.07) * max(5, pixelSize * 1.2);
  const startBtnCenterY = toothBottomY + max(76, pixelSize * 13.5) + btnFloatY;
  const layout = getStartSceneButtonLayout(startBtnCenterY, pixelSize);
  startBtn = layout.start;
  guideBtn = layout.guide;

  drawStartButton(startBtn, pixelSize);
  drawGuideButtonBelowStart(guideBtn, pixelSize);
}

function drawClinicScene() {
  background(215, 236, 242);

  if (clinicLoaded && clinicImg && clinicImg.width > 0) {
    imageMode(CORNER);
    image(clinicImg, 0, 0, width, height);
  }

  if (clinicLoadFailed) {
    push();
    fill(30, 50, 75);
    textSize(20);
    text('找不到「Code_Generated_Image牙醫室」圖片，請確認檔名與副檔名', width * 0.5, 80);
    pop();
  }

  cursor(ARROW);

  if (char2.active) {
    updateCharacter2();
    drawCharacter2();
    if (char2.isCrouching) {
      drawChallengeBoxAboveChar2();
    }
  }

  if (char1.active) {
    updateCharacter1();
    drawCharacter1();
  }

  drawTouchMoveButtons();
}

// 繪製單顆牙齒（含正常牙齒與隨機蛀牙外觀）
function drawSingleToothTo(pg, x, y, w, h, cornerR, angle, rowType, isCavity) {
  pg.push();
  pg.translate(x, y);
  pg.rotate(angle);
  pg.rectMode(CENTER);

  pg.stroke(isCavity ? color(92, 52, 34) : color(188, 152, 148));
  pg.strokeWeight(isCavity ? 1.8 : 1.4);
  pg.fill(isCavity ? color(242, 224, 188) : color(253, 251, 250));
  pg.rect(0, 0, w, h, cornerR);

  pg.noStroke();
  pg.fill(236, 228, 228, 140);
  if (rowType === 'upper') {
    pg.rect(0, h * 0.24, w * 0.72, h * 0.34, cornerR * 0.6);
  } else {
    pg.rect(0, -h * 0.24, w * 0.72, h * 0.34, cornerR * 0.6);
  }

  if (isCavity) {
    const spotR = min(w, h) * 0.36;
    pg.noStroke();
    pg.fill(68, 36, 22);
    pg.ellipse(0, 0, spotR * 1.25, spotR * 1.15);
    pg.fill(36, 18, 12);
    pg.ellipse(spotR * 0.08, -spotR * 0.06, spotR * 0.75, spotR * 0.7);
  }

  pg.pop();
}

// 繪製會冒汗的汗珠
function drawSweatDrop(pg, x, y, r) {
  pg.push();
  pg.translate(x, y);
  pg.noStroke();
  pg.fill(120, 205, 250, 230);
  pg.beginShape();
  pg.vertex(0, -r * 1.35);
  pg.bezierVertex(r * 0.95, -r * 0.1, r * 0.95, r * 0.95, 0, r * 1.05);
  pg.bezierVertex(-r * 0.95, r * 0.95, -r * 0.95, -r * 0.1, 0, -r * 1.35);
  pg.endShape(CLOSE);

  pg.fill(255, 255, 255, 190);
  pg.ellipse(-r * 0.28, -r * 0.1, r * 0.35, r * 0.55);
  pg.pop();
}

// 將全螢幕大嘴巴場景繪製到指定畫布
function renderMouthArtwork(pg, isSweatingAndNoseMoving) {
  const w = pg.width;
  const h = pg.height;
  const cx = w * 0.5;
  const minDim = min(w, h);
  mouthToothHitboxes = [];

  if (cavityToothIndex < 0 || cavityToothIndex >= 32) {
    cavityToothIndex = floor(random(0, 32));
  }

  pg.push();

  pg.background(251, 218, 212);

  const earW = w * 0.085;
  const earH = h * 0.24;
  const earX = w * 0.945;
  const earY = h * 0.48;

  pg.noStroke();
  pg.fill(246, 206, 200);
  pg.ellipse(earX, earY, earW, earH);
  pg.noFill();
  pg.stroke(224, 176, 170);
  pg.strokeWeight(max(2, minDim * 0.004));
  pg.arc(earX - earW * 0.08, earY, earW * 0.42, earH * 0.45, -HALF_PI * 0.65, HALF_PI * 0.65);

  const noseW = min(w * 0.22, 220);
  const noseH = min(h * 0.13, 105);
  const noseBaseY = h * 0.075;
  const noseMoveX = isSweatingAndNoseMoving ? sin(frameCount * 0.16) * 4.5 : 0;
  const noseMoveY = isSweatingAndNoseMoving ? cos(frameCount * 0.22) * 2.2 : 0;
  const noseX = cx + noseMoveX;
  const noseY = noseBaseY + noseMoveY;

  pg.noStroke();
  pg.fill(244, 198, 192);
  pg.ellipse(noseX, noseY + noseH * 0.12, noseW * 1.15, noseH * 0.9);
  pg.fill(249, 212, 206);
  pg.ellipse(noseX, noseY, noseW, noseH * 0.72);

  const nostrilW = noseW * 0.14;
  const nostrilH = noseH * 0.26;
  const nostrilOffsetX = noseW * 0.18;
  pg.fill(78, 52, 20);
  pg.ellipse(noseX - nostrilOffsetX, noseY + noseH * 0.03, nostrilW, nostrilH);
  pg.ellipse(noseX + nostrilOffsetX, noseY + noseH * 0.03, nostrilW, nostrilH);

  if (isSweatingAndNoseMoving) {
    const dropR = max(5, minDim * 0.011);
    const cycle1 = (frameCount * 0.035) % 1;
    const cycle2 = ((frameCount * 0.035) + 0.5) % 1;

    drawSweatDrop(
      pg,
      noseX - noseW * 0.52 - cycle1 * 6,
      noseY + cycle1 * 22,
      dropR * (1 - cycle1 * 0.25)
    );
    drawSweatDrop(
      pg,
      noseX + noseW * 0.52 + cycle2 * 6,
      noseY + 4 + cycle2 * 22,
      dropR * (1 - cycle2 * 0.25)
    );
  }

  const mouthW = w * 0.86;
  const mouthH = h * 0.78;
  const mouthY = h * 0.565;
  const mouthR = min(mouthW, mouthH) * 0.24;

  const mouthLeft = cx - mouthW * 0.5;
  const mouthTop = mouthY - mouthH * 0.5;
  const mouthBottom = mouthY + mouthH * 0.5;

  pg.rectMode(CENTER);
  pg.noStroke();
  pg.fill(246, 202, 196);
  pg.rect(cx, mouthY, mouthW + max(18, minDim * 0.026), mouthH + max(18, minDim * 0.026), mouthR + 10);

  const ctx = pg.drawingContext;
  ctx.save();
  ctx.beginPath();
  ctx.roundRect(mouthLeft, mouthTop, mouthW, mouthH, mouthR);
  ctx.clip();

  pg.background(118, 10, 12);

  const tongueW = mouthW * 0.78;
  const tongueH = mouthH * 0.42;
  const tongueSwayX = sin(frameCount * 0.075) * (mouthW * 0.045);
  const tongueSwayY = cos(frameCount * 0.11) * (mouthH * 0.015);
  const tongueTilt = sin(frameCount * 0.075) * 0.06;
  const tongueX = cx + tongueSwayX;
  const tongueY = mouthBottom - tongueH * 0.24 + tongueSwayY;

  pg.push();
  pg.translate(tongueX, tongueY);
  pg.rotate(tongueTilt);
  pg.noStroke();
  pg.fill(228, 74, 92);
  pg.ellipse(0, 0, tongueW, tongueH);
  pg.pop();

  const upperGumH = mouthH * 0.145;
  const lowerGumH = mouthH * 0.135;
  const upperArcSpanW = mouthW * 0.88;
  const lowerArcSpanW = mouthW * 0.86;
  const upperArchDrop = mouthH * 0.062;
  const lowerArchLift = mouthH * 0.058;

  function getUpperArchY(x) {
    const u = constrain((x - cx) / (upperArcSpanW * 0.5), -1.25, 1.25);
    return mouthTop + upperGumH * 0.76 + pow(abs(u), 2.15) * upperArchDrop;
  }

  function getLowerArchY(x) {
    const u = constrain((x - cx) / (lowerArcSpanW * 0.5), -1.25, 1.25);
    return mouthBottom - lowerGumH * 0.76 - pow(abs(u), 2.15) * lowerArchLift;
  }

  function getUpperGumEdgeY(x) {
    return getUpperArchY(x) + upperGumH * 0.22;
  }

  function getLowerGumEdgeY(x) {
    return getLowerArchY(x) - lowerGumH * 0.22;
  }

  const upperTeethSpecs = [
    [0.76, 0.62, 0.26],
    [0.86, 0.68, 0.28],
    [0.84, 0.72, 0.28],
    [0.94, 0.76, 0.24],
    [0.88, 0.78, 0.24],
    [0.94, 0.82, 0.20],
    [1.02, 0.86, 0.18],
    [1.06, 0.88, 0.18],
    [1.06, 0.88, 0.18],
    [1.02, 0.86, 0.18],
    [0.94, 0.82, 0.20],
    [0.88, 0.78, 0.24],
    [0.94, 0.76, 0.24],
    [0.84, 0.72, 0.28],
    [0.86, 0.68, 0.28],
    [0.76, 0.62, 0.26]
  ];

  const upperCount = upperTeethSpecs.length;
  const upperStepX = upperArcSpanW / (upperCount - 1);
  const baseUpperToothW = upperStepX * 0.86;
  const baseUpperToothH = upperGumH * 0.62;

  for (let i = 0; i < upperCount; i++) {
    const u = upperCount === 1 ? 0 : (i / (upperCount - 1)) * 2 - 1;
    const [wScale, hScale, rScale] = upperTeethSpecs[i];

    const tw = baseUpperToothW * wScale;
    const th = baseUpperToothH * hScale;
    const tr = min(tw, th) * rScale;

    const tx = cx + u * (upperArcSpanW * 0.5);
    const ty = getUpperGumEdgeY(tx) + th * 0.18;
    const tiltAngle = u * 0.26;
    const globalIdx = i;
    const isCavity = globalIdx === cavityToothIndex;

    drawSingleToothTo(pg, tx, ty, tw, th, tr, tiltAngle, 'upper', isCavity);

    const code = UPPER_ROW_CODES[i];
    const info = UPPER_TOOTH_INFO[code];
    mouthToothHitboxes.push({
      index: globalIdx,
      x: tx,
      y: ty,
      w: tw,
      h: th,
      rowLabel: '上排',
      code: info.code,
      name: info.name,
      age: info.age,
      isCavity
    });
  }

  const lowerTeethSpecs = [
    [0.74, 0.60, 0.26],
    [0.84, 0.65, 0.28],
    [0.82, 0.70, 0.28],
    [0.92, 0.74, 0.24],
    [0.86, 0.76, 0.24],
    [0.92, 0.80, 0.20],
    [1.00, 0.84, 0.18],
    [1.04, 0.86, 0.18],
    [1.04, 0.86, 0.18],
    [1.00, 0.84, 0.18],
    [0.92, 0.80, 0.20],
    [0.86, 0.76, 0.24],
    [0.92, 0.74, 0.24],
    [0.82, 0.70, 0.28],
    [0.84, 0.65, 0.28],
    [0.74, 0.60, 0.26]
  ];

  const lowerCount = lowerTeethSpecs.length;
  const lowerStepX = lowerArcSpanW / (lowerCount - 1);
  const baseLowerToothW = lowerStepX * 0.86;
  const baseLowerToothH = lowerGumH * 0.62;

  for (let i = 0; i < lowerCount; i++) {
    const u = lowerCount === 1 ? 0 : (i / (lowerCount - 1)) * 2 - 1;
    const [wScale, hScale, rScale] = lowerTeethSpecs[i];

    const tw = baseLowerToothW * wScale;
    const th = baseLowerToothH * hScale;
    const tr = min(tw, th) * rScale;

    const tx = cx + u * (lowerArcSpanW * 0.5);
    const ty = getLowerGumEdgeY(tx) - th * 0.18;
    const tiltAngle = -u * 0.24;
    const globalIdx = upperCount + i;
    const isCavity = globalIdx === cavityToothIndex;

    drawSingleToothTo(pg, tx, ty, tw, th, tr, tiltAngle, 'lower', isCavity);

    const code = LOWER_ROW_CODES[i];
    const info = LOWER_TOOTH_INFO[code];
    mouthToothHitboxes.push({
      index: globalIdx,
      x: tx,
      y: ty,
      w: tw,
      h: th,
      rowLabel: '下排',
      code: info.code,
      name: info.name,
      age: info.age,
      isCavity
    });
  }

  const gumSteps = 32;
  pg.noStroke();
  pg.fill(236, 152, 144);
  pg.beginShape();
  pg.vertex(mouthLeft - 8, mouthTop - 8);
  pg.vertex(mouthLeft + mouthW + 8, mouthTop - 8);
  for (let s = gumSteps; s >= 0; s--) {
    const gx = mouthLeft - 8 + ((mouthW + 16) * s) / gumSteps;
    const gy = getUpperGumEdgeY(gx);
    pg.vertex(gx, gy);
  }
  pg.endShape(CLOSE);

  pg.fill(236, 152, 144);
  pg.beginShape();
  pg.vertex(mouthLeft - 8, mouthBottom + 8);
  for (let s = 0; s <= gumSteps; s++) {
    const gx = mouthLeft - 8 + ((mouthW + 16) * s) / gumSteps;
    const gy = getLowerGumEdgeY(gx);
    pg.vertex(gx, gy);
  }
  pg.vertex(mouthLeft + mouthW + 8, mouthBottom + 8);
  pg.endShape(CLOSE);

  ctx.restore();

  pg.noFill();
  pg.stroke(230, 164, 156);
  pg.strokeWeight(max(3, minDim * 0.006));
  pg.rectMode(CENTER);
  pg.rect(cx, mouthY, mouthW, mouthH, mouthR);

  pg.pop();
}

// 尋找目前放大鏡對準的最接近牙齒
function findTargetedTooth(mx, my) {
  let bestTooth = null;
  let bestScore = Infinity;

  for (let i = 0; i < mouthToothHitboxes.length; i++) {
    const t = mouthToothHitboxes[i];
    const hitRadiusX = max(t.w * 0.72, 18);
    const hitRadiusY = max(t.h * 0.78, 18);
    const nx = (mx - t.x) / hitRadiusX;
    const ny = (my - t.y) / hitRadiusY;
    const normDist = sqrt(nx * nx + ny * ny);

    if (normDist <= 1.15 && normDist < bestScore) {
      bestScore = normDist;
      bestTooth = t;
    }
  }

  return bestTooth;
}

// 繪製隨滑鼠移動的放大鏡：對準牙齒時單一放大該顆牙齒
function drawMagnifyingGlass(mx, my, sourceBuffer, targetTooth) {
  push();

  const lensRadius = constrain(min(width, height) * 0.115, 58, 96);
  const ctx = drawingContext;

  noStroke();
  fill(25, 35, 55, 55);
  ellipse(mx + 6, my + 8, lensRadius * 2.12, lensRadius * 2.12);

  ctx.save();
  ctx.beginPath();
  ctx.arc(mx, my, lensRadius - 3, 0, TWO_PI);
  ctx.clip();

  if (targetTooth) {
    const singleToothZoom = constrain((lensRadius * 1.15) / max(targetTooth.w, targetTooth.h), 2.1, 3.6);
    const srcW = (lensRadius * 2) / singleToothZoom;
    const srcH = (lensRadius * 2) / singleToothZoom;
    const sx = constrain(targetTooth.x - srcW * 0.5, 0, max(0, width - srcW));
    const sy = constrain(targetTooth.y - srcH * 0.5, 0, max(0, height - srcH));

    imageMode(CORNER);
    image(
      sourceBuffer,
      mx - lensRadius,
      my - lensRadius,
      lensRadius * 2,
      lensRadius * 2,
      sx,
      sy,
      srcW,
      srcH
    );
  } else {
    const zoomFactor = 1.65;
    const srcW = (lensRadius * 2) / zoomFactor;
    const srcH = (lensRadius * 2) / zoomFactor;
    const sx = constrain(mx - srcW * 0.5, 0, max(0, width - srcW));
    const sy = constrain(my - srcH * 0.5, 0, max(0, height - srcH));

    imageMode(CORNER);
    image(
      sourceBuffer,
      mx - lensRadius,
      my - lensRadius,
      lensRadius * 2,
      lensRadius * 2,
      sx,
      sy,
      srcW,
      srcH
    );
  }

  noStroke();
  fill(215, 242, 255, 32);
  ellipse(mx, my, lensRadius * 2, lensRadius * 2);

  fill(255, 255, 255, 110);
  push();
  translate(mx - lensRadius * 0.34, my - lensRadius * 0.34);
  rotate(-PI * 0.25);
  ellipse(0, 0, lensRadius * 0.56, lensRadius * 0.22);
  pop();

  ctx.restore();

  push();
  translate(mx, my);
  rotate(PI * 0.25);

  const neckStart = lensRadius + 2;
  const neckLen = lensRadius * 0.26;
  const handleLen = lensRadius * 1.15;
  const handleW = max(16, lensRadius * 0.26);

  noStroke();
  fill(25, 35, 55, 55);
  rectMode(CORNER);
  rect(neckStart + neckLen + 3, -handleW * 0.5 + 5, handleLen, handleW, handleW * 0.5);

  stroke(38, 52, 74);
  strokeWeight(2.5);
  fill(175, 190, 210);
  rect(neckStart, -handleW * 0.32, neckLen + 4, handleW * 0.64, 4);

  const handleCol = targetTooth && targetTooth.isCavity
    ? color(217, 72, 68)
    : targetTooth
      ? color(35, 125, 225)
      : color(56, 72, 98);
  fill(handleCol);
  rect(neckStart + neckLen, -handleW * 0.5, handleLen, handleW, handleW * 0.5);

  noStroke();
  fill(130, 155, 190, 140);
  rect(neckStart + neckLen + 8, -handleW * 0.26, handleLen - 16, handleW * 0.18, 4);

  pop();

  noFill();
  const rimCol = targetTooth && targetTooth.isCavity
    ? color(205, 55, 52)
    : targetTooth
      ? color(25, 105, 205)
      : color(38, 52, 74);
  stroke(rimCol);
  strokeWeight(max(8, lensRadius * 0.13));
  ellipse(mx, my, lensRadius * 2.04, lensRadius * 2.04);

  stroke(195, 210, 228);
  strokeWeight(max(3.5, lensRadius * 0.055));
  ellipse(mx, my, lensRadius * 2.04, lensRadius * 2.04);

  stroke(255, 255, 255, 180);
  strokeWeight(2);
  arc(mx, my, lensRadius * 1.92, lensRadius * 1.92, PI * 1.1, PI * 1.65);

  pop();
}

// 繪製左上角得分欄（顯示獲得的星星數）
function drawTopLeftScoreboard() {
  push();

  const boardW = 216;
  const boardH = 48;
  const boardX = 24 + boardW * 0.5;
  const boardY = 24 + boardH * 0.5;

  rectMode(CENTER);
  noStroke();
  fill(20, 32, 50, 65);
  rect(boardX, boardY + 3, boardW, boardH, 10);

  fill(255, 255, 255, 245);
  stroke(38, 52, 74);
  strokeWeight(2.2);
  rect(boardX, boardY, boardW, boardH, 10);

  noStroke();
  fill(32, 46, 68);
  textAlign(LEFT, CENTER);
  textStyle(BOLD);
  textSize(15);
  text(`得分：${starScore} 顆`, boardX - boardW * 0.5 + 14, boardY + 1);

  const starsText = '★'.repeat(starScore) + '☆'.repeat(max(0, TOTAL_QUIZ_COUNT - starScore));
  fill(235, 168, 22);
  textAlign(RIGHT, CENTER);
  textSize(17);
  text(starsText, boardX + boardW * 0.5 - 14, boardY + 1);

  pop();
}

// 繪製對準牙齒時的字幕說明列（確保字幕完全不超出方框）
function drawToothSubtitle(targetTooth) {
  if (!targetTooth || cavityFound) return;

  push();
  const subW = min(max(320, width * 0.46), width - 48);
  const subH = 48;
  const subX = width * 0.5;
  const subY = height - subH * 0.5 - 22;

  const cavityTag = targetTooth.isCavity ? '【蛀牙！】' : '';
  const fullText = `${cavityTag}${targetTooth.rowLabel} ${targetTooth.code}：${targetTooth.name}（${targetTooth.age}）`;

  rectMode(CENTER);
  noStroke();
  fill(20, 32, 50, 75);
  rect(subX, subY + 4, subW, subH, 10);

  fill(targetTooth.isCavity ? color(92, 24, 24, 245) : color(28, 36, 52, 240));
  stroke(255, 255, 255, 95);
  strokeWeight(1.5);
  rect(subX, subY, subW, subH, 10);

  textAlign(CENTER, CENTER);
  textStyle(BOLD);
  let fSize = 16;
  textSize(fSize);
  while (textWidth(fullText) > subW - 28 && fSize > 11) {
    fSize -= 0.5;
    textSize(fSize);
  }

  noStroke();
  fill(255, 255, 255);
  text(fullText, subX, subY + 1, subW - 20, subH - 10);
  pop();
}

// 將文字依最大寬度自動斷行，確保在方框內不超出邊界
function wrapTextToLines(str, maxWidth, fontSize, isBold = false) {
  push();
  textStyle(isBold ? BOLD : NORMAL);
  textSize(fontSize);

  const lines = [];
  let currentLine = '';

  for (let i = 0; i < str.length; i++) {
    const ch = str.charAt(i);
    if (ch === '\n') {
      lines.push(currentLine);
      currentLine = '';
      continue;
    }
    const candidate = currentLine + ch;
    if (textWidth(candidate) <= maxWidth || currentLine.length === 0) {
      currentLine = candidate;
    } else {
      lines.push(currentLine);
      currentLine = ch;
    }
  }

  if (currentLine.length > 0) {
    lines.push(currentLine);
  }
  pop();
  return lines;
}

// 繪製配角與置於上下排牙齒中間的長方形是非題對話框
function drawRightSidekickAndQuiz() {
  if (!cavityFound || !currentQuiz) return;

  push();

  const isAnsweredCorrectly = quizAnswerResult !== null && quizAnswerResult.isCorrect;

  const r2SheetW = isAnsweredCorrectly ? SIDEKICK_CROUCH_SHEET_WIDTH : SIDEKICK1_SHEET_WIDTH;
  const r2SheetH = isAnsweredCorrectly ? SIDEKICK_CROUCH_SHEET_HEIGHT : SIDEKICK1_SHEET_HEIGHT;
  const r2Frames = isAnsweredCorrectly ? SIDEKICK_CROUCH_FRAME_COUNT : SIDEKICK1_FRAME_COUNT;
  const r2Img = isAnsweredCorrectly ? sidekickCrouchImg : sidekick1Img;
  const r2Loaded = isAnsweredCorrectly ? sidekickCrouchLoaded : sidekick1Loaded;

  const r2Scale = constrain(min(width / 640, height / 360), 1.0, 1.75);
  const r2W = (r2SheetW / r2Frames) * r2Scale;
  const r2H = r2SheetH * r2Scale;
  const r2X = width - r2W * 0.5 - 24;
  const r2Y = height - r2H * 0.5 - 18;

  noStroke();
  fill(20, 35, 55, 75);
  ellipse(r2X, r2Y + r2H * 0.48, r2W * 0.72, max(6, r2H * 0.1));

  if (r2Loaded && r2Img && r2Img.width > 0) {
    const srcFrameW = r2Img.width / r2Frames;
    const srcFrameH = r2Img.height;
    const currentFrame = floor(frameCount / 10) % r2Frames;
    const sx = currentFrame * srcFrameW;
    imageMode(CENTER);
    image(r2Img, r2X, r2Y, r2W, r2H, sx, 0, srcFrameW, srcFrameH);
  } else {
    rectMode(CENTER);
    fill(255, 250, 220, 240);
    stroke(38, 52, 74);
    strokeWeight(2);
    rect(r2X, r2Y, max(120, r2W), max(64, r2H), 8);
    noStroke();
    fill(38, 52, 74);
    textSize(13);
    text(isAnsweredCorrectly ? '配角蹲下' : '配角出題中', r2X, r2Y);
  }

  const panelW = min(520, max(340, width * 0.44), width - 48);
  const innerW = panelW - 44;

  const titleStr = `發現蛀牙護牙是非題（第 ${currentQuestionNum} / ${TOTAL_QUIZ_COUNT} 題）`;
  const titleSize = 16;
  const titleH = 30;

  const qFontSize = 15.5;
  const qLineH = 22;
  const qLines = wrapTextToLines(currentQuiz.q, innerW - 24, qFontSize, false);
  const qBoxH = max(56, qLines.length * qLineH + 22);

  const optBtnW = (innerW - 16) * 0.5;
  const optBtnH = 42;

  let explainLines = [];
  let explainBoxH = 0;
  let nextBtnH = 0;
  if (quizAnswerResult) {
    const verdict = quizAnswerResult.isCorrect ? '答對了！' : `答錯了（正解：${currentQuiz.answer}）`;
    const explainStr = `${verdict}${currentQuiz.tip}`;
    explainLines = wrapTextToLines(explainStr, innerW - 28, 16, true);
    explainBoxH = max(62, explainLines.length * 24 + 22);
    nextBtnH = 38;
  }

  const gapY = 12;
  let panelH = 20 + titleH + gapY + qBoxH + gapY + optBtnH + 20;
  if (quizAnswerResult) {
    panelH += gapY + explainBoxH + gapY + nextBtnH;
  }
  panelH = min(panelH, height - 48);

  const panelX = width * 0.5;
  const panelY = height * 0.52;

  const panelTop = panelY - panelH * 0.5;
  const titleY = panelTop + 20 + titleH * 0.5;
  const qBoxCenterY = titleY + titleH * 0.5 + gapY + qBoxH * 0.5;
  const btnY = qBoxCenterY + qBoxH * 0.5 + gapY + optBtnH * 0.5;
  const circleX = panelX - optBtnW * 0.5 - 8;
  const crossX = panelX + optBtnW * 0.5 + 8;

  const explainCenterY = btnY + optBtnH * 0.5 + gapY + explainBoxH * 0.5;
  const nextY = explainCenterY + explainBoxH * 0.5 + gapY + nextBtnH * 0.5;
  const nextW = 160;
  const nextLabel = currentQuestionNum < TOTAL_QUIZ_COUNT ? '下一題' : '進入下一關';

  quizUI = {
    panelX,
    panelY,
    panelW,
    panelH,
    circleBtn: { x: circleX, y: btnY, w: optBtnW, h: optBtnH },
    crossBtn: { x: crossX, y: btnY, w: optBtnW, h: optBtnH },
    nextBtn: { x: panelX, y: nextY, w: nextW, h: nextBtnH }
  };

  rectMode(CENTER);
  noStroke();
  fill(20, 35, 55, 80);
  rect(panelX, panelY + 4, panelW, panelH, 10);

  fill(255, 255, 255, 254);
  stroke(38, 52, 74);
  strokeWeight(2.5);
  rect(panelX, panelY, panelW, panelH, 10);

  textAlign(CENTER, CENTER);
  textStyle(BOLD);
  textSize(titleSize);
  noStroke();
  fill(210, 56, 52);
  text(titleStr, panelX, titleY, innerW, titleH);

  fill(246, 249, 253);
  stroke(72, 92, 122);
  strokeWeight(1.6);
  rect(panelX, qBoxCenterY, innerW, qBoxH, 6);

  noStroke();
  fill(28, 42, 62);
  textStyle(NORMAL);
  textSize(qFontSize);
  const qStartY = qBoxCenterY - ((qLines.length - 1) * qLineH) * 0.5;
  for (let i = 0; i < qLines.length; i++) {
    text(qLines[i], panelX, qStartY + i * qLineH);
  }

  const hoverCircle = isPointInsideRect(mouseX, mouseY, quizUI.circleBtn);
  const hoverCross = isPointInsideRect(mouseX, mouseY, quizUI.crossBtn);

  stroke(25, 95, 60);
  strokeWeight(2);
  textStyle(BOLD);
  let circleFill = hoverCircle ? color(62, 188, 122) : color(38, 162, 98);
  if (quizAnswerResult && quizAnswerResult.choice === 'O') {
    circleFill = quizAnswerResult.isCorrect ? color(32, 168, 92) : color(218, 68, 62);
  }
  fill(circleFill);
  rect(circleX, btnY, optBtnW, optBtnH, 6);

  noStroke();
  fill(255, 255, 255);
  textSize(21);
  text('○', circleX, btnY + 1);

  stroke(125, 38, 36);
  strokeWeight(2);
  let crossFill = hoverCross ? color(238, 92, 84) : color(212, 68, 62);
  if (quizAnswerResult && quizAnswerResult.choice === 'X') {
    crossFill = quizAnswerResult.isCorrect ? color(32, 168, 92) : color(218, 68, 62);
  }
  fill(crossFill);
  rect(crossX, btnY, optBtnW, optBtnH, 6);

  noStroke();
  fill(255, 255, 255);
  textSize(21);
  text('×', crossX, btnY + 1);

  if (quizAnswerResult) {
    fill(quizAnswerResult.isCorrect ? color(248, 253, 250) : color(254, 247, 247));
    stroke(quizAnswerResult.isCorrect ? color(34, 154, 88) : color(205, 65, 60));
    strokeWeight(2);
    rect(panelX, explainCenterY, innerW, explainBoxH, 10);

    noStroke();
    fill(quizAnswerResult.isCorrect ? color(20, 124, 66) : color(188, 44, 40));
    textStyle(BOLD);
    textSize(16);
    const exLineH = 24;
    const exStartY = explainCenterY - ((explainLines.length - 1) * exLineH) * 0.5;
    for (let i = 0; i < explainLines.length; i++) {
      text(explainLines[i], panelX, exStartY + i * exLineH);
    }

    const hoverNext = isPointInsideRect(mouseX, mouseY, quizUI.nextBtn);

    stroke(25, 65, 115);
    strokeWeight(1.8);
    fill(hoverNext ? color(65, 152, 245) : color(35, 122, 218));
    rect(panelX, nextY, nextW, nextBtnH, 6);

    noStroke();
    fill(255, 255, 255);
    textSize(14);
    text(nextLabel, panelX, nextY + 1);
  }

  pop();
}

// 三題作答完畢後，只顯示「進入下一關」按鈕
function drawQuizSummaryDialog() {
  if (currentQuestionNum <= TOTAL_QUIZ_COUNT) return;

  push();
  colorMode(RGB, 255);
  const label = '進入下一關';
  const fontSize = 26;
  const charSpacing = fontSize * 1.15;
  const nextStageW = max(260, label.length * charSpacing + 48);
  const nextStageH = 68;
  const nextStageX = width * 0.5;
  const nextStageY = height * 0.52;

  quizUI.nextBtn = { x: nextStageX, y: nextStageY, w: nextStageW, h: nextStageH };

  const hoverNextStage = isPointInsideRect(mouseX, mouseY, quizUI.nextBtn);

  rectMode(CENTER);
  noFill();
  stroke(255, 255, 255, hoverNextStage ? 230 : 155);
  strokeWeight(hoverNextStage ? 2.6 : 1.8);
  rect(nextStageX, nextStageY, nextStageW, nextStageH, 12);

  colorMode(HSB, 360, 100, 100);
  textAlign(CENTER, CENTER);
  textStyle(BOLD);
  textSize(fontSize);

  const totalSpan = charSpacing * (label.length - 1);
  const firstCharX = nextStageX - totalSpan * 0.5;

  for (let i = 0; i < label.length; i++) {
    const ch = label.charAt(i);
    const baseCharX = firstCharX + i * charSpacing;
    const moveX = sin(frameCount * 0.09 + i * 0.9) * 6.5;
    const hue = (frameCount * 3.2 + i * 42) % 360;

    noStroke();
    fill(hue, 88, 95);
    text(ch, baseCharX + moveX, nextStageY + 1);
  }

  pop();
}

// 繪製第三個頁面（大嘴巴挑戰頁面 + 左上得分欄 + 條件式放大鏡 + 三題是非題 + 答錯全螢幕左右震動）
function drawMouthScene() {
  if (!mouthBuffer || mouthBuffer.width !== width || mouthBuffer.height !== height) {
    mouthBuffer = createGraphics(width, height);
  }

  const isFinishedAllThree = currentQuestionNum > TOTAL_QUIZ_COUNT;
  const isSweatingAndNoseMoving = !cavityFound && !isFinishedAllThree;

  renderMouthArtwork(mouthBuffer, isSweatingAndNoseMoving);

  const hasMouseMoved = mouseX > 0 || mouseY > 0;
  const lensX = hasMouseMoved ? mouseX : width * 0.5;
  const lensY = hasMouseMoved ? mouseY : height * 0.42;

  const targetedTooth = isSweatingAndNoseMoving ? findTargetedTooth(lensX, lensY) : null;

  if (targetedTooth && targetedTooth.isCavity && !cavityFound) {
    cavityFound = true;
  }

  const hoveringTouchBtn =
    isPointInsideRect(mouseX, mouseY, touchNavButtons.left) ||
    isPointInsideRect(mouseX, mouseY, touchNavButtons.right);

  const showMagnifier = isSweatingAndNoseMoving && !hoveringTouchBtn;

  let shakeOffsetX = 0;
  if (shakeFramesRemaining > 0) {
    shakeOffsetX = sin(shakeFramesRemaining * 1.65) * shakeMagnitude;
    shakeFramesRemaining--;
  }

  push();
  translate(shakeOffsetX, 0);

  imageMode(CORNER);
  image(mouthBuffer, 0, 0);

  drawTopLeftScoreboard();
  drawToothSubtitle(targetedTooth);
  drawRightSidekickAndQuiz();
  drawQuizSummaryDialog();

  pop();

  drawTouchMoveButtons();

  if (!showMagnifier) {
    cursor(ARROW);
  } else {
    noCursor();
    drawMagnifyingGlass(lensX, lensY, mouthBuffer, targetedTooth);
  }
}

function drawChallengeBoxAboveChar2() {
  push();

  const m2 = getChar2Metrics(true);
  const boxW = min(max(260, width * 0.28), width - 32);
  const boxH = 128;
  const boxX = constrain(char2.x, boxW * 0.5 + 16, width - boxW * 0.5 - 16);
  const char2TopY = char2.y - m2.displayH * 0.5;
  const boxY = max(boxH * 0.5 + 16, char2TopY - boxH * 0.5 - 16);

  const btnW = (boxW - 44) * 0.5;
  const btnH = 34;
  const btnY = boxY + boxH * 0.5 - 26;
  const acceptX = boxX - btnW * 0.5 - 6;
  const declineX = boxX + btnW * 0.5 + 6;

  challengeBoxUI = {
    boxX,
    boxY,
    boxW,
    boxH,
    acceptBtn: { x: acceptX, y: btnY, w: btnW, h: btnH },
    declineBtn: { x: declineX, y: btnY, w: btnW, h: btnH }
  };

  const hoverAccept = isPointInsideRect(mouseX, mouseY, challengeBoxUI.acceptBtn);
  const hoverDecline = isPointInsideRect(mouseX, mouseY, challengeBoxUI.declineBtn);

  if (hoverAccept || hoverDecline) {
    cursor(HAND);
  }

  rectMode(CENTER);
  noStroke();
  fill(20, 40, 65, 55);
  rect(boxX, boxY + 4, boxW, boxH, 14);

  fill(255, 255, 255);
  stroke(38, 52, 74);
  strokeWeight(2.5);
  rect(boxX, boxY, boxW, boxH, 14);

  noStroke();
  fill(255, 255, 255);
  const tipX = constrain(char2.x, boxX - boxW * 0.25, boxX + boxW * 0.25);
  const tipY = boxY + boxH * 0.5 + 10;
  triangle(tipX - 10, boxY + boxH * 0.5 - 1, tipX + 10, boxY + boxH * 0.5 - 1, tipX, tipY);

  fill(32, 46, 68);
  noStroke();
  textAlign(CENTER, CENTER);
  textStyle(BOLD);
  textSize(14);
  text('歡迎加入牙齒小尖兵挑戰任務\n是否要開始挑戰？', boxX, boxY - 22);

  stroke(25, 65, 115);
  strokeWeight(1.8);
  fill(hoverAccept ? color(70, 160, 255) : color(35, 125, 225));
  rect(acceptX, btnY, btnW, btnH, 8);

  fill(255, 255, 255);
  noStroke();
  textSize(14);
  text('挑戰', acceptX, btnY + 1);

  stroke(75, 85, 100);
  strokeWeight(1.8);
  fill(hoverDecline ? color(175, 185, 200) : color(145, 155, 170));
  rect(declineX, btnY, btnW, btnH, 8);

  fill(255, 255, 255);
  noStroke();
  textSize(14);
  text('不挑戰', declineX, btnY + 1);

  pop();
}

function drawCharacter2() {
  push();

  const crouching = char2.isCrouching;
  const m2 = getChar2Metrics(crouching);

  noStroke();
  fill(20, 35, 55, 85);
  ellipse(char2.x, m2.groundY + 2, m2.displayW * 0.72, max(6, m2.displayH * 0.1));

  imageMode(CENTER);

  if (crouching) {
    if (sidekickCrouchLoaded && sidekickCrouchImg && sidekickCrouchImg.width > 0) {
      const srcFrameW = sidekickCrouchImg.width / SIDEKICK_CROUCH_FRAME_COUNT;
      const srcFrameH = sidekickCrouchImg.height;
      const currentFrame = floor(frameCount / 10) % SIDEKICK_CROUCH_FRAME_COUNT;
      const sx = currentFrame * srcFrameW;
      image(sidekickCrouchImg, char2.x, char2.y, m2.displayW, m2.displayH, sx, 0, srcFrameW, srcFrameH);
    } else if (sidekickCrouchLoadFailed) {
      rectMode(CENTER);
      fill(255, 250, 220, 235);
      stroke(38, 44, 58);
      strokeWeight(2);
      rect(char2.x, char2.y, max(160, m2.displayW), max(70, m2.displayH), 10);

      noStroke();
      fill(38, 44, 58);
      textSize(13);
      text('找不到「配角蹲下」檔案\n請確認檔名與副檔名', char2.x, char2.y);
    }
  } else {
    if (sidekick1Loaded && sidekick1Img && sidekick1Img.width > 0) {
      const srcFrameW = sidekick1Img.width / SIDEKICK1_FRAME_COUNT;
      const srcFrameH = sidekick1Img.height;
      const currentFrame = floor(frameCount / 10) % SIDEKICK1_FRAME_COUNT;
      const sx = currentFrame * srcFrameW;
      image(sidekick1Img, char2.x, char2.y, m2.displayW, m2.displayH, sx, 0, srcFrameW, srcFrameH);
    } else if (sidekick1LoadFailed) {
      rectMode(CENTER);
      fill(255, 250, 220, 235);
      stroke(38, 44, 58);
      strokeWeight(2);
      rect(char2.x, char2.y, max(160, m2.displayW), max(70, m2.displayH), 10);

      noStroke();
      fill(38, 44, 58);
      textSize(13);
      text('找不到「配角1」檔案\n請確認檔名與副檔名', char2.x, char2.y);
    }
  }

  pop();
}

function drawCharacter1() {
  push();

  const m = getChar1Metrics();
  const jumpHeight = max(0, m.standingCenterY - char1.y);
  const shadowScale = constrain(1 - jumpHeight / max(120, height * 0.25), 0.35, 1.0);
  noStroke();
  fill(20, 35, 55, 85 * shadowScale);
  ellipse(char1.x, m.groundY + 2, m.displayW * 0.72 * shadowScale, max(6, m.displayH * 0.1 * shadowScale));

  imageMode(CENTER);

  if (walkSheetLoaded && walkSheetImg && walkSheetImg.width > 0) {
    const srcFrameW = walkSheetImg.width / WALK_FRAME_COUNT;
    const srcFrameH = walkSheetImg.height;
    const currentFrame = char1.isMoving ? floor(frameCount / 8) % WALK_FRAME_COUNT : 0;
    const sx = currentFrame * srcFrameW;

    translate(char1.x, char1.y);
    if (char1.facing === -1) {
      scale(-1, 1);
    }
    image(walkSheetImg, 0, 0, m.displayW, m.displayH, sx, 0, srcFrameW, srcFrameH);
  } else if (walkSheetLoadFailed) {
    rectMode(CENTER);
    fill(255, 250, 220, 235);
    stroke(38, 44, 58);
    strokeWeight(2);
    rect(char1.x, char1.y, max(220, m.displayW), max(70, m.displayH), 10);

    noStroke();
    fill(38, 44, 58);
    textSize(14);
    text('找不到「主角走路.png」\n請確認已移至與 sketch.js 同層', char1.x, char1.y);
  }

  pop();
}

function drawStartButton(btnRect, ps) {
  push();

  const { x: cx, y: cy, w: btnW, h: btnH } = btnRect;
  rectMode(CENTER);

  const isHoverStart = isPointInsideRect(mouseX, mouseY, btnRect);
  const isHoverGuide = isPointInsideRect(mouseX, mouseY, guideBtn);

  cursor(isHoverStart || isHoverGuide ? HAND : ARROW);

  noStroke();
  fill(15, 42, 95);
  rect(cx, cy + max(5, ps * 0.9), btnW, btnH, max(10, ps * 1.8));

  stroke(22, 35, 65);
  strokeWeight(max(2.2, ps * 0.65));
  fill(isHoverStart ? color(56, 152, 255) : color(30, 118, 232));
  rect(cx, cy, btnW, btnH, max(10, ps * 1.8));

  noStroke();
  fill(140, 205, 255, 110);
  rect(cx, cy - btnH * 0.24, btnW - max(20, ps * 3.6), max(3.5, ps * 0.7), max(4, ps * 0.9));

  textAlign(CENTER, CENTER);
  textStyle(BOLD);
  textSize(max(22, ps * 5.2));
  noStroke();
  fill(255, 255, 255);
  text('遊戲開始', cx, cy + 1);

  pop();
}

// 繪製起始畫面「遊戲開始」按鈕下方的「遊戲說明」按鈕
function drawGuideButtonBelowStart(btnRect, ps) {
  push();
  const { x: cx, y: cy, w: btnW, h: btnH } = btnRect;
  rectMode(CENTER);

  const isHover = isPointInsideRect(mouseX, mouseY, btnRect);

  noStroke();
  fill(12, 24, 48, 130);
  rect(cx, cy + max(4, ps * 0.7), btnW, btnH, max(9, ps * 1.6));

  stroke(255, 255, 255);
  strokeWeight(max(2, ps * 0.55));
  fill(isHover ? color(48, 62, 92, 245) : color(24, 34, 54, 225));
  rect(cx, cy, btnW, btnH, max(9, ps * 1.6));

  noStroke();
  fill(255, 255, 255);
  textAlign(CENTER, CENTER);
  textStyle(BOLD);
  textSize(max(18, ps * 4.2));
  text('遊戲說明', cx, cy + 1);

  pop();
}

function recordStageAnswer(isCorrect) {
  stageAnsweredCount++;
  if (isCorrect) {
    stageCorrectCount++;
    starScore++;
  } else {
    shakeFramesRemaining = 20;
    shakeMagnitude = 12;
  }
}

// 統一處理滑鼠或觸控點擊事件
function handlePointerPressAt(px, py) {
  if (currentScene === 'start' && showingInstructions) {
    if (isPointInsideRect(px, py, guideBackBtn)) {
      showingInstructions = false;
      cursor(ARROW);
    }
    return;
  }

  if (currentScene === 'start') {
    if (isPointInsideRect(px, py, startBtn)) {
      showingInstructions = false;
      clearTouchMoveStates();
      spawnCharacter1();
      spawnCharacter2();
      currentScene = 'clinic';
      cursor(ARROW);
      return;
    }
    if (isPointInsideRect(px, py, guideBtn)) {
      showingInstructions = true;
      cursor(ARROW);
      return;
    }
    return;
  }

  if (
    currentScene === 'clinic' ||
    currentScene === 'mouth' ||
    currentScene === 'next_stage' ||
    currentScene === 'after_stage'
  ) {
    if (isPointInsideRect(px, py, touchNavButtons.left)) {
      handleDirectionButtonPress('left');
      return;
    }
    if (isPointInsideRect(px, py, touchNavButtons.right)) {
      handleDirectionButtonPress('right');
      return;
    }
  }

  if (currentScene === 'after_stage') {
    if (isPointInsideRect(px, py, settlementButtons.retry)) {
      enterNextStageScene();
      return;
    }
    if (isPointInsideRect(px, py, settlementButtons.home)) {
      resetToStartScene();
      return;
    }
    return;
  }

  if (currentScene === 'next_stage') {
    if (stageFailedVisible) {
      if (isPointInsideRect(px, py, stageFailReturnBtn)) {
        resetToStartScene();
      }
      return;
    }

    if (stageActiveQuestion) {
      if (!stageAnswerState) {
        if (stageActiveQuestion.type === 'mcq') {
          for (let i = 0; i < stageMcqRects.length; i++) {
            const r = stageMcqRects[i];
            if (isPointInsideRect(px, py, r)) {
              const isCorrect = r.index === stageActiveQuestion.answer;
              stageAnswerState = { chosen: r.index, isCorrect };
              recordStageAnswer(isCorrect);
              return;
            }
          }
        } else {
          const clickedCircle = isPointInsideRect(px, py, stageTfRects.circle);
          const clickedCross = isPointInsideRect(px, py, stageTfRects.cross);

          if (clickedCircle || clickedCross) {
            const chosen = clickedCircle ? 'O' : 'X';
            const isCorrect = chosen === stageActiveQuestion.answer;
            stageAnswerState = { chosen, isCorrect };
            recordStageAnswer(isCorrect);
            return;
          }
        }
      } else if (stageTfRects.next && isPointInsideRect(px, py, stageTfRects.next)) {
        const finishedAll = stageAnsweredCount >= NEXT_STAGE_TARGET_ANSWERS;
        stageActiveQuestion = null;
        stageAnswerState = null;
        if (finishedAll) {
          enterAfterStageScene();
        }
      }
      return;
    }

    return;
  }

  if (currentScene === 'clinic') {
    if (char2.active && char2.isCrouching) {
      if (isPointInsideRect(px, py, challengeBoxUI.acceptBtn)) {
        challengeChoice = 'accept';
        enterMouthChallengeScene();
        return;
      }

      if (isPointInsideRect(px, py, challengeBoxUI.declineBtn)) {
        resetToStartScene();
        return;
      }
    }
  } else if (currentScene === 'mouth') {
    if (currentQuestionNum > TOTAL_QUIZ_COUNT) {
      if (isPointInsideRect(px, py, quizUI.nextBtn)) {
        enterNextStageScene();
      }
      return;
    }

    if (cavityFound && currentQuiz) {
      const clickedCircle = isPointInsideRect(px, py, quizUI.circleBtn);
      const clickedCross = isPointInsideRect(px, py, quizUI.crossBtn);

      if (!quizAnswerResult && (clickedCircle || clickedCross)) {
        const chosen = clickedCircle ? 'O' : 'X';
        const isCorrect = currentQuiz.answer === chosen;
        quizAnswerResult = { choice: chosen, isCorrect };
        mouthAnsweredCount++;

        if (isCorrect) {
          mouthCorrectCount++;
          starScore++;
        } else {
          shakeFramesRemaining = 24;
          shakeMagnitude = 16;
        }
        return;
      }

      if (quizAnswerResult && isPointInsideRect(px, py, quizUI.nextBtn)) {
        advanceToNextQuestionOrFinish();
      }
    }
  }
}

function mousePressed() {
  handlePointerPressAt(mouseX, mouseY);
}

function mouseReleased() {
  handleDirectionButtonRelease('left');
  handleDirectionButtonRelease('right');
}

function touchStarted() {
  if (touches && touches.length > 0) {
    for (let i = 0; i < touches.length; i++) {
      handlePointerPressAt(touches[i].x, touches[i].y);
    }
    return false;
  }
  handlePointerPressAt(mouseX, mouseY);
  return false;
}

function touchEnded() {
  if (!touches || touches.length === 0) {
    clearTouchMoveStates();
    return false;
  }

  let stillLeft = false;
  let stillRight = false;
  for (let i = 0; i < touches.length; i++) {
    if (isPointInsideRect(touches[i].x, touches[i].y, touchNavButtons.left)) {
      stillLeft = true;
    }
    if (isPointInsideRect(touches[i].x, touches[i].y, touchNavButtons.right)) {
      stillRight = true;
    }
  }
  touchHeldLeft = stillLeft;
  touchHeldRight = stillRight;
  return false;
}

function px(ox, oy, ps, gx, gy, gw, gh, col) {
  push();
  noStroke();
  fill(col[0], col[1], col[2], col.length === 4 ? col[3] : 255);
  rect(floor(ox + gx * ps), floor(oy + gy * ps), ceil(gw * ps), ceil(gh * ps));
  pop();
}

function drawToothShapePath(ps) {
  beginShape();
  vertex(-9.5 * ps, -9.5 * ps);
  bezierVertex(-8.5 * ps, -11.5 * ps, -3.5 * ps, -11.5 * ps, 0, -8.5 * ps);
  bezierVertex(3.5 * ps, -11.5 * ps, 8.5 * ps, -11.5 * ps, 9.5 * ps, -9.5 * ps);
  bezierVertex(11.5 * ps, -7.5 * ps, 11.5 * ps, 1.5 * ps, 9.5 * ps, 5.5 * ps);
  bezierVertex(8.8 * ps, 9.5 * ps, 7.2 * ps, 11.5 * ps, 5.2 * ps, 11.0 * ps);
  bezierVertex(3.4 * ps, 10.5 * ps, 2.5 * ps, 5.0 * ps, 0, 5.0 * ps);
  bezierVertex(-2.5 * ps, 5.0 * ps, -3.4 * ps, 10.5 * ps, -5.2 * ps, 11.0 * ps);
  bezierVertex(-7.2 * ps, 11.5 * ps, -8.8 * ps, 9.5 * ps, -9.5 * ps, 5.5 * ps);
  bezierVertex(-11.5 * ps, 1.5 * ps, -11.5 * ps, -7.5 * ps, -9.5 * ps, -9.5 * ps);
  endShape(CLOSE);
}

function drawIllustratedTooth(x, y, ps, label) {
  push();
  translate(x, y);
  scale(1.12, 1.42);

  noStroke();
  fill(20, 38, 68, 85);
  ellipse(0, 12.6 * ps, 13.5 * ps, 3.4 * ps);

  fill(248, 250, 253);
  stroke(38, 44, 58);
  strokeWeight(max(2.2, ps * 1.15));
  strokeJoin(ROUND);
  drawToothShapePath(ps);

  noStroke();
  fill(212, 222, 236, 175);
  ellipse(5.8 * ps, -1.0 * ps, 6.2 * ps, 15.0 * ps);
  ellipse(0, 8.2 * ps, 11.5 * ps, 4.2 * ps);

  fill(255, 255, 255, 210);
  ellipse(-4.6 * ps, -5.2 * ps, 5.6 * ps, 7.2 * ps);

  noFill();
  stroke(38, 44, 58);
  strokeWeight(max(2.2, ps * 1.15));
  strokeJoin(ROUND);
  drawToothShapePath(ps);

  textAlign(CENTER, CENTER);
  textStyle(BOLD);
  textSize(ps * 7.6);
  stroke(38, 44, 58);
  strokeWeight(max(2.2, ps * 1.1));
  fill(242, 118, 96);
  text(label, 0, ps * -1.4);

  pop();
}

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
  if (mouthBuffer) {
    mouthBuffer.resizeCanvas(windowWidth, windowHeight);
  }
}