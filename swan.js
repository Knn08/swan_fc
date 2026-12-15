// 接続状態の表示
const connectStatus = document.getElementById("connectStatus");

// ボタン
const connectBtn = document.getElementById("connectBtn");
const disconnectBtn = document.getElementById("disconnectBtn");

// 接続ボタン
connectBtn.addEventListener("click", function() {
  connectStatus.textContent = "接続中";
  connectStatus.style.color = "#4caf50";
});

// 解除ボタン
disconnectBtn.addEventListener("click", function() {
  connectStatus.textContent = "未接続";
  connectStatus.style.color = "#666";
});