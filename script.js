const $ = (s) => document.querySelector(s);
// Scroll progress and gentle reveal cues.
const progress = $('#progress');
addEventListener('scroll', () => { const max = document.documentElement.scrollHeight - innerHeight; progress.style.width = (max > 0 ? scrollY / max * 100 : 0) + '%'; }, {passive:true});

// Love question: the first two answers shrink; only the third unlocks the letter.
const answers = [...document.querySelectorAll('.answer')];
const feedback = $('#answerFeedback');
const toLetter = $('#toLetter');
answers.forEach(btn => btn.addEventListener('click', () => {
  if (btn.dataset.answer !== '3') {
    answers.forEach(a => { if (a.dataset.answer !== '3') a.classList.add('shrunk'); });
    feedback.textContent = 'نه نه… یه بار دیگه فکر کن :)';
    return;
  }
  answers.forEach(a => { a.disabled = true; if (a !== btn) a.classList.add('shrunk'); });
  feedback.textContent = 'می‌دونستم همینو انتخاب می‌کنی! ♡';
  toLetter.classList.remove('hidden');
}));
toLetter.addEventListener('click', () => $('#letter').scrollIntoView({behavior:'smooth'}));

// Birthday sequence: wish prompt -> 15-to-1 -> chibis -> Amir blows -> flames go out.
let birthdayStarted = false;
$('#startBirthday').addEventListener('click', () => {
  if (birthdayStarted) return;
  birthdayStarted = true;
  const count = $('#countdown');
  const note = $('#birthdayNote');
  const start = $('#startBirthday');
  const candles = $('#candles');
  const chibi = $('#chibiEntry');
  const wind = $('#wind');

  start.disabled = true;
  start.textContent = 'MAKE A WISH';
  note.textContent = 'چشماتو ببند و یه آرزو کن…';

  // Give Amir a quiet moment to make a wish before the countdown begins.
  setTimeout(() => {
    let n = 15;
    count.textContent = n;
    count.classList.add('show');
    note.textContent = '۱۵ ثانیه برای آرزوت…';

    const timer = setInterval(() => {
      n--;
      if (n > 0) {
        count.textContent = n;
      } else {
        clearInterval(timer);
        count.classList.remove('show');
        note.textContent = 'حالا نوبت توئه عمرم…';
        chibi.classList.add('visible');

        setTimeout(() => {
          chibi.classList.add('blowing');
          wind.classList.add('active');
          setTimeout(() => {
            candles.classList.add('off');
            note.textContent = 'تولدت مبارک عمرم! ♡';
            start.textContent = 'WISH MADE';
            start.disabled = true;
          }, 700);
        }, 1300);
      }
    }, 1000);
  }, 4000);
});
