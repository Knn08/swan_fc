// すべてのハートボタンを取得
const heartButtons = document.querySelectorAll(".heart-btn");

// それぞれのハートにクリックイベントを設定
heartButtons.forEach(function(button) {

  button.type = "button";
  button.setAttribute("aria-label", "いいね");
  button.setAttribute("aria-pressed", "false");

  button.addEventListener("click", function() {

    // いいね状態を切り替え
    button.classList.toggle("liked");

    // 現在の状態を確認
    const isLiked = button.classList.contains("liked");

    // ハートの表示を変更
    button.textContent = isLiked ? "♥" : "♡";

    // アクセシビリティ用
    button.setAttribute("aria-pressed", String(isLiked));

  });

});