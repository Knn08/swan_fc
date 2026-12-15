// ========================================
// カードデータ
// ========================================

// 仮のカード8枚
const cards = [
  { id: 1 },
  { id: 2 },
  { id: 3 },
  { id: 4 },
  { id: 5 },
  { id: 6 },
  { id: 7 },
  { id: 8 }
];


// ========================================
// オキニの保存データ
// ========================================

const storageKey = "favoriteCards";

let favorites;

try {
  const saved = JSON.parse(localStorage.getItem(storageKey));
  favorites = Array.isArray(saved) ? saved : [];
} catch {
  favorites = [];
}


// ========================================
// HTML要素の取得
// ========================================

const favoritePage =
  document.getElementById("favoritePage");

const myCollectionPage =
  document.getElementById("myCollectionPage");

const favoriteTab =
  document.getElementById("favoriteTab");

const collectionTab =
  document.getElementById("collectionTab");

const favoriteGallery =
  document.getElementById("favoriteGallery");

const collectionGallery =
  document.getElementById("collectionGallery");


// ========================================
// カードを作成
// ========================================

function createCard(card) {

  const galleryCard = document.createElement("div");
  galleryCard.className = "gallery-card";

  const heart = document.createElement("button");
  heart.className = "heart";
  heart.type = "button";

  const isFavorite = favorites.includes(card.id);

  heart.textContent = isFavorite ? "♥" : "♡";

  if (isFavorite) {
    heart.classList.add("is-favorite");
  }

  heart.setAttribute(
    "aria-label",
    isFavorite ? "オキニを解除" : "オキニに登録"
  );

  heart.setAttribute("aria-pressed", String(isFavorite));

  // ハートを押したとき
  heart.addEventListener("click", function () {
    toggleFavorite(card.id);
  });

  galleryCard.appendChild(heart);

  return galleryCard;
}


// ========================================
// オキニ登録・解除
// ========================================

function toggleFavorite(cardId) {

  if (favorites.includes(cardId)) {

    // 登録済みなら解除
    favorites = favorites.filter(
      id => id !== cardId
    );

  } else {

    // 未登録なら追加
    favorites.push(cardId);

  }

  // 保存
  localStorage.setItem(
    storageKey,
    JSON.stringify(favorites)
  );

  // 表示更新
  renderCards();
}


// ========================================
// カード一覧を表示
// ========================================

function renderCards() {

  favoriteGallery.innerHTML = "";
  collectionGallery.innerHTML = "";

  cards.forEach(function (card) {

    // マイコレクションには全カード表示
    collectionGallery.appendChild(
      createCard(card)
    );

    // オキニには登録済みカードだけ表示
    if (favorites.includes(card.id)) {

      favoriteGallery.appendChild(
        createCard(card)
      );

    }

  });

}


// ========================================
// タブ切り替え
// ========================================

favoriteTab.addEventListener("click", function () {

  favoritePage.classList.add("active");
  myCollectionPage.classList.remove("active");

  favoriteTab.classList.add("active");
  collectionTab.classList.remove("active");

});


collectionTab.addEventListener("click", function () {

  myCollectionPage.classList.add("active");
  favoritePage.classList.remove("active");

  collectionTab.classList.add("active");
  favoriteTab.classList.remove("active");

});


// ========================================
// 初期表示
// ========================================

renderCards();