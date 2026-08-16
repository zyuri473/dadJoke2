const answers = [
  "布団がふっとんだ",
  "電話に出んわ",
  "ネコが寝転んだ",
  "そんなバナナ",
  "当たり前だのクラッカー",
  "コーディネートは、こーでねーと",
  "校長は絶好調！",
  "アイムソーリー、ヒゲソーリー",
  "トイレに行っといれ",
  "朝食まずくて、超ショック",
];

const squirrelImage = document.getElementById("squirrel-image");
const answerBoard = document.getElementById("answer-board");

// チャットテキストを追加する関数
function addChatText(val, type) {
  if (!val) return false;
  const text = document.createElement('li');
  text.innerHTML = val;
  if (type === "other") {
    text.classList.add("message-other");
  }
  const chatWindow = document.getElementById("chat-list");
  chatWindow.appendChild(text);
  chatWindow.scrollTop = chatWindow.scrollHeight; // 自動スクロール
}

// ギャグの吹き出しを表示する関数
function showAnswerBoard() {
  const index = Math.floor(Math.random() * answers.length);
  const joke = answers[index];

  // 吹き出しにギャグを表示
  answerBoard.innerHTML = joke;
  answerBoard.classList.remove("hidden");

  // チャットにも同時に追加
  addChatText("アスタリスくん: " + joke, "other");

  // 2.5秒後に吹き出しを消す
  setTimeout(function () {
    answerBoard.classList.add("hidden");
  }, 2500);
}

// 送信ボタンクリックイベント
document.getElementById("chat-send").addEventListener("click", () => {
  const inputText = document.getElementById("chat-input");
  if (!inputText.value.trim()) return;

  addChatText("あなた: " + inputText.value, "you");
  inputText.value = "";

  // 返答（ギャグ吹き出し表示）
  setTimeout(showAnswerBoard, 400);
});

// リスクリック時のイベント
squirrelImage.addEventListener("click", showAnswerBoard);

// 初期メッセージ
setTimeout(function () {
  addChatText("アスタリスくん：まさか、オヤジ化？リスを押してみてね。", "other");
}, 800);