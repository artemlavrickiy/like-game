let current = 0;
const screens = document.querySelectorAll('.screen');

function next() {
  screens[current].classList.remove('active');
  current++;
  screens[current].classList.add('active');

  if (current === 4) startTyping();
  if (current === 6) autoNext();
}

// сцена 3 — убегающая кнопка
const runBtn = document.getElementById('runBtn');
let runCount = 0;

runBtn.addEventListener('mouseenter', () => {
  if (runCount < 3) {
    runBtn.style.transform = `translate(${rand()}px, ${rand()}px)`;
    runCount++;
  } else {
    runBtn.onclick = next;
  }
});

// сцена 4 — кнопка "Закончить"
document.getElementById('endBtn').addEventListener('mouseenter', e => {
  e.target.style.transform = `translate(${rand()}px, ${rand()}px)`;
});

// сцена 5 — печатающийся текст
const typingText = [
  "А теперь серьёзно…",
  "Я хотел тебе сделать приятное"
];

function startTyping() {
  const el = document.getElementById('typing1');
  let line = 0, char = 0;
  el.textContent = "";

  const interval = setInterval(() => {
    if (char < typingText[line].length) {
      el.textContent += typingText[line][char++];
    } else {
      line++;
      char = 0;
      if (line >= typingText.length) clearInterval(interval);
      else el.textContent += " ";
    }
  }, 60);
}

// сцена 6 — нравится
const likes = [
  "Мне нравится, как ты смеёшься",
  "Мне нравится, как ты хорошо шутишь",
  "Мне нравится, как ты остаёшься собой"
];
let likeIndex = 0;

function nextLike() {
  const el = document.getElementById('likeText');
  likeIndex++;
  if (likeIndex < likes.length) {
    el.textContent = likes[likeIndex];
  } else {
    next();
  }
}

// сцена 8 — автопереход
function autoNext() {
  setTimeout(next, 2500);
}

// сцена 11 — кнопка "Нет"
document.getElementById('noLikeBtn').addEventListener('mouseenter', e => {
  e.target.style.transform = `translate(${rand()}px, ${rand()}px)`;
});

function rand() {
  return Math.random() * 200 - 100;
}
