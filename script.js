const CORRECT_DATE = "2007-12-15";

// ভাসমান হার্ট
const hearts = ['❤️', '💖', '💕', '💗', '🌸', '💝', '✨'];
function createHeart() {
  const h = document.createElement('div');
  h.className = 'heart';
  h.textContent = hearts[Math.floor(Math.random() * hearts.length)];
  h.style.left = Math.random() * 100 + 'vw';
  h.style.animationDuration = (Math.random() * 5 + 6) + 's';
  h.style.fontSize = (Math.random() * 22 + 16) + 'px';
  document.body.appendChild(h);
  setTimeout(() => h.remove(), 12000);
}
setInterval(createHeart, 350);

// বেলুন তৈরি
function createBalloons() {
  const colors = ['#ff4d6d', '#ffb3c6', '#ffd86b', '#c471ed', '#67e8f9', '#a12b6e'];
  setInterval(() => {
    const balloon = document.createElement('div');
    balloon.className = 'balloon';
    balloon.style.left = Math.random() * 100 + 'vw';
    balloon.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
    balloon.style.animationDuration = (Math.random() * 3 + 5) + 's';
    balloon.style.width = (Math.random() * 20 + 40) + 'px';
    balloon.style.height = (Math.random() * 30 + 50) + 'px';
    document.body.appendChild(balloon);
    setTimeout(() => balloon.remove(), 8000);
  }, 400); 
}

// ফুল তৈরি
function createFlowers() {
  const flowers = ['🌹', '🌸', '🌺', '💐', '🌷'];
  setInterval(() => {
    const f = document.createElement('div');
    f.className = 'flower';
    f.textContent = flowers[Math.floor(Math.random() * flowers.length)];
    f.style.left = Math.random() * 100 + 'vw';
    f.style.animationDuration = (Math.random() * 4 + 6) + 's';
    f.style.fontSize = (Math.random() * 20 + 30) + 'px';
    document.body.appendChild(f);
    setTimeout(() => f.remove(), 12000);
  }, 500); 
}

// ভাসমান লেখা তৈরি
function createFloatingTexts() {
  const texts = ["Happy Birthday Liza", "Happy Birthday Liza 🎂", "Love You Liza ❤️", "Happy Birthday Liza 🎉", "Happy Birthday Liza 🎈"];
  setInterval(() => {
    const t = document.createElement('div');
    t.className = 'floating-text';
    t.textContent = texts[Math.floor(Math.random() * texts.length)];
    t.style.left = Math.random() * 80 + 10 + 'vw'; 
    t.style.fontSize = (Math.random() * 1.5 + 1.8) + 'rem'; 
    t.style.animationDuration = '6s'; 
    document.body.appendChild(t);
    setTimeout(() => t.remove(), 6000); 
  }, 300); 
}

// সারপ্রাইজ দেখানো
function showSurprise() {
  document.getElementById('surprise').classList.add('show');
}

// তারিখ চেক করা
function checkDate() {
  const input = document.getElementById('dateInput').value;
  const error = document.getElementById('errorMsg');
  const card  = document.getElementById('lockScreen');

  if (!input) {
    error.textContent = "তারিখটা তো দাওনি! 😅";
    shakeCard(card);
    return;
  }

  const [year, month, day] = input.split('-');
  const [, correctMonth, correctDay] = CORRECT_DATE.split('-');

  if (month === correctMonth && day === correctDay) {
    document.getElementById('lockScreen').classList.add('hidden');
    document.getElementById('birthdayScreen').classList.remove('hidden');
    
    createBalloons();
    createFlowers();
    createFloatingTexts();

    const music = document.getElementById('bgMusic');
    music.play().then(() => {
      document.getElementById('musicBtn').textContent = '🔊';
    }).catch((err) => {
      console.log("গান বাজাতে সমস্যা: ", err);
      document.getElementById('musicBtn').textContent = '🎵';
    });
    
  } else {
    error.textContent = "উফ! মনে হচ্ছে ভুল তারিখ দিয়েছ 😄 আবার চেষ্টা করো";
    shakeCard(card);
  }
}

// কার্ড শেক করা
function shakeCard(el) {
  el.classList.add('shake');
  setTimeout(() => el.classList.remove('shake'), 500);
}

// মিউজিক কন্ট্রোল
let playing = false;
function toggleMusic() {
  const music = document.getElementById('bgMusic');
  const btn = document.getElementById('musicBtn');
  if (playing) {
    music.pause();
    btn.textContent = '🎵';
  } else {
    music.play().catch(()=>{});
    btn.textContent = '🔊';
  }
  playing = !playing;
}