// ========================================
// メッセージデータ（仮）
// ========================================

const messages = [
  {
    id: 1,
    text: "○○からメッセージカードが届きました！"
  },
  {
    id: 2,
    text: "新しいメッセージカードが届きました！"
  },
  {
    id: 3,
    text: "○○からプレゼントが届きました！"
  },
  {
    id: 4,
    text: "新しいお知らせがあります！"
  }
];

// ========================================
// 既読状態の保存
// ========================================

// ページを開くたびに未読に戻す
let readMessages = [];

// ========================================
// HTML要素
// ========================================

const unreadPage = document.getElementById("unreadPage");
const historyPage = document.getElementById("historyPage");

const unreadTab = document.getElementById("unreadTab");
const historyTab = document.getElementById("historyTab");

const unreadList = document.getElementById("unreadList");
const historyList = document.getElementById("historyList");

// ========================================
// カード作成
// ========================================

function createMessageCard(message, isRead) {

  const card = document.createElement(
    isRead ? "div" : "button"
  );

  card.className = "message-card";

  if (!isRead) {
    card.classList.add("unread");
    card.type = "button";
  }

  const avatar = document.createElement("div");
  avatar.className = "avatar";
  avatar.textContent = "顔写真";

  const text = document.createElement("div");
  text.className = "message-text";
  text.textContent = message.text;

  card.appendChild(avatar);
  card.appendChild(text);

  // 未読カードを押すと既読にする
  if (!isRead) {
    card.addEventListener("click", function () {
      markAsRead(message.id);
    });
  }

  return card;
}

// ========================================
// 既読にする
// ========================================

function markAsRead(id) {

  if (!readMessages.includes(id)) {
    readMessages.push(id);
  }

  renderMessages();
}


// ========================================
// メッセージ一覧表示
// ========================================

function renderMessages() {

  unreadList.innerHTML = "";
  historyList.innerHTML = "";

  messages.forEach(function (message) {

    const isRead = readMessages.includes(message.id);

    if (isRead) {
      historyList.appendChild(
        createMessageCard(message, true)
      );
    } else {
      unreadList.appendChild(
        createMessageCard(message, false)
      );
    }

  });

  if (unreadList.children.length === 0) {
    unreadList.innerHTML =
      '<p class="empty-message">未読のメッセージはありません</p>';
  }

  if (historyList.children.length === 0) {
    historyList.innerHTML =
      '<p class="empty-message">履歴はありません</p>';
  }
}

// ========================================
// タブ切り替え
// ========================================

unreadTab.addEventListener("click", function () {

  unreadPage.classList.add("active");
  historyPage.classList.remove("active");

  unreadTab.classList.add("active");
  historyTab.classList.remove("active");

});

historyTab.addEventListener("click", function () {

  historyPage.classList.add("active");
  unreadPage.classList.remove("active");

  historyTab.classList.add("active");
  unreadTab.classList.remove("active");

});

// ========================================
// 初期表示
// ========================================

renderMessages();