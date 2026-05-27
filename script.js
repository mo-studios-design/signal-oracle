const signs = [
  "你等待的回应，也许早已存在于沉默之中。",
  "有些事情正在慢慢靠近。",
  "今天适合把注意力收回自己。",
  "不要急着寻找答案。",
  "真正属于你的东西，不会轻易错过。",
  "你的边界，正在慢慢恢复你的轮廓。",
  "沉默里也藏着答案。",
  "暂停不是退后，而是为了看清方向。",
  "新的入口正在出现。",
  "情绪像潮水，会来，也会退。",
  "看不清的时候，不代表没有路。",
  "一点点光，也足够带你走过今天。"
];

const button = document.getElementById("drawBtn");
const result = document.getElementById("message");
const card = document.getElementById("resultCard");

button.onclick = function () {
  const random = signs[Math.floor(Math.random() * signs.length)];
  result.innerText = random;
  card.classList.remove("hidden");
};