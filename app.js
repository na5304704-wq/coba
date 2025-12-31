// app.js - core logic for Gombal PWA (extended)
const phrases = [
  // ROMANTIS - Deep & Heartfelt
  { text: "Kalau rindu itu makanan, aku kenyang tiap kali ingat {name}.", category: 'romantis' },
  { text: "Bintang-gemintang nggak ada apa-apanya dibanding tatapanmu {name}.", category: 'romantis' },
  { text: "Mau nggak aku jadi alasan kamu tersenyum tiap pagi, {name}?", category: 'romantis' },
  { text: "Kalau kamu jadi lagu, aku mau jadi rewind biar selalu dengar kamu {name}.", category: 'romantis' },
  { text: "Nggak perlu GPS, hatiku selalu pulang ke arahmu {name}.", category: 'romantis' },
  { text: "Setiap detik bersamamu {name}, rasanya seperti mimpi yang nggak mau bangun.", category: 'romantis' },
  { text: "Kamu seperti matahari {name}, bikin hidupku terang dan hangat selalu.", category: 'romantis' },
  { text: "Kalau cinta itu puisi, kamu {name} adalah bait terindah yang pernah kutulis.", category: 'romantis' },
  { text: "Aku bersyukur setiap hari karena Tuhan kasih aku kamu {name}.", category: 'romantis' },
  { text: "Dunia ini lebih indah karena ada kamu {name} di dalamnya.", category: 'romantis' },
  { text: "Kamu {name} itu seperti pelangi setelah hujan, selalu bawa warna ke hidupku.", category: 'romantis' },
  { text: "Setiap pagi aku bangun, hal pertama yang kupikirkan adalah kamu {name}.", category: 'romantis' },
  { text: "Kalau aku bisa memilih, aku mau menghabiskan sisa hidupku dengan kamu {name}.", category: 'romantis' },
  { text: "Kamu {name} itu seperti bintang di langit malam, selalu jadi panduan hatiku.", category: 'romantis' },
  { text: "Aku nggak butuh banyak hal, cukup kamu {name} yang selalu ada untukku.", category: 'romantis' },
  { text: "Setiap senyummu {name} itu seperti obat yang menyembuhkan semua luka di hatiku.", category: 'romantis' },
  { text: "Kalau waktu bisa diulang, aku mau ulang setiap momen bersamamu {name}.", category: 'romantis' },
  { text: "Kamu {name} itu seperti rumah, tempat hatiku selalu merasa aman dan nyaman.", category: 'romantis' },
  { text: "Aku mau jadi orang yang selalu ada untuk kamu {name}, di saat senang maupun susah.", category: 'romantis' },
  { text: "Setiap kali lihat kamu {name}, rasanya semua masalah dunia jadi nggak penting.", category: 'romantis' },
  
  // MANIS & SWEET
  { text: "Kamu {name} itu seperti madu, manisnya bikin aku ketagihan.", category: 'manis' },
  { text: "Kalau kamu {name} jadi bunga, aku mau jadi lebah yang selalu kembali ke kamu.", category: 'manis' },
  { text: "Setiap kali dengar suaramu {name}, rasanya seperti denger lagu favorit yang diputar terus.", category: 'manis' },
  { text: "Kamu {name} itu seperti es krim di hari panas, selalu bikin segar dan bahagia.", category: 'manis' },
  { text: "Aku mau jadi selimut buat kamu {name}, biar kamu selalu hangat dan nyaman.", category: 'manis' },
  { text: "Kalau pelukan itu bisa diukur, pelukanmu {name} itu yang paling sempurna.", category: 'manis' },
  { text: "Kamu {name} itu seperti cokelat, semakin lama semakin bikin ketagihan.", category: 'manis' },
  { text: "Setiap kali kamu {name} tersenyum, rasanya dunia jadi lebih cerah.", category: 'manis' },
  { text: "Aku mau jadi bantal buat kamu {name}, biar kamu selalu bisa istirahat dengan nyaman.", category: 'manis' },
  { text: "Kamu {name} itu seperti hujan pertama di musim kemarau, selalu dinanti dan dinikmati.", category: 'manis' },
  
  // JENAKA & FUNNY
  { text: "Kamu seperti wifi, jantungku selalu nyari sinyalmu.", category: 'jenaka' },
  { text: "Senyummu palsu? Nggak, itu bikin hari ini jadi asli bahagia.", category: 'jenaka' },
  { text: "Kamu itu seperti kopi pagi, bikin semangat dan nggak bisa dilewatkan.", category: 'jenaka' },
  { text: "Kamu bikin aku lupa kata sandi — karena hatiku cuma untukmu.", category: 'jenaka' },
  { text: "Kalau kamu hujan, aku siap jadi payung buat kamu.", category: 'jenaka' },
  { text: "Aku mau jadi kamera supaya bisa selalu melihat senyummu.", category: 'jenaka' },
  { text: "Kamu seperti kunci jawaban ujian hidupku — selalu benar.", category: 'jenaka' },
  { text: "Kamu itu sinyal terbaik buat hatiku — full bar terus.", category: 'jenaka' },
  { text: "Kalau kamu ngeteh, aku mau jadi gula supaya hidupmu manis.", category: 'jenaka' },
  { text: "Kamu jangan cemberut, nanti wajah cantikmu diprotes awan.", category: 'jenaka' },
  { text: "Kalau peluk itu hobi, aku siap jadi orang yang paling rajin.", category: 'jenaka' },
  { text: "Setiap kali mulutku bilang 'hai', itu artinya aku kangen kamu {name}.", category: 'jenaka' },
  { text: "Kadang aku lupa, tapi nggak soal kamu — itu yang penting.", category: 'jenaka' },
  { text: "Kamu {name} itu seperti charger, bikin baterai hatiku selalu penuh.", category: 'jenaka' },
  { text: "Kalau kamu {name} jadi aplikasi, aku mau jadi user yang paling aktif.", category: 'jenaka' },
  { text: "Kamu {name} itu seperti notifikasi, selalu bikin aku penasaran dan senang.", category: 'jenaka' },
  
  // SPESIAL UNTUK SHEARLY
  { text: "Shearly, namamu aja sudah bikin hatiku berdebar-debar.", category: 'spesial' },
  { text: "Setiap kali dengar nama Shearly, rasanya seperti denger lagu cinta yang paling indah.", category: 'spesial' },
  { text: "Shearly, kamu itu seperti bintang yang paling terang di langit malamku.", category: 'spesial' },
  { text: "Kalau ada yang tanya siapa yang paling berarti, jawabanku selalu Shearly.", category: 'spesial' },
  { text: "Shearly, aku mau jadi orang yang selalu bikin kamu bahagia setiap hari.", category: 'spesial' },
  { text: "Setiap pagi aku bangun, hal pertama yang kupikirkan adalah Shearly.", category: 'spesial' },
  { text: "Shearly, kamu itu seperti mimpi indah yang nggak pernah mau aku bangunkan.", category: 'spesial' },
  { text: "Kalau aku bisa memilih, aku mau menghabiskan sisa hidupku dengan Shearly.", category: 'spesial' },
  { text: "Shearly, setiap senyummu itu seperti sinar matahari yang hangatkan hatiku.", category: 'spesial' },
  { text: "Aku bersyukur setiap hari karena Tuhan kasih aku Shearly di hidupku.", category: 'spesial' }
];

const DEFAULT_NAME = 'Shearly';
let anim = null;
let mainAnimUrls = [];
let currentMainAnimUrl = null;
let reactionAnimUrls = { imut: [], nakal: [] };

// Function untuk set main animation (global scope)
function setMainAnimation(url){
  const container = document.getElementById('anim');
  if (anim){ try{ anim.destroy(); }catch(e){} anim = null; }
  currentMainAnimUrl = url;
  container.classList.add('hidden');
  setTimeout(()=>{
    anim = lottie.loadAnimation({
      container: container,
      renderer: 'svg',
      loop: true,
      autoplay: true,
      path: url
    });
    // fade in shortly after load starts
    setTimeout(()=> container.classList.remove('hidden'), 120);
  }, 200);
}

// Fungsi untuk membuat efek floating hearts yang romantis (global scope) - lebih sederhana
function createFloatingHearts(){
  const wrap = document.querySelector('.anim-wrap');
  if (!wrap) return;
  
  // Hanya 2-3 hearts yang halus dan romantis
  const heartEmojis = ['❤️', '💕', '💖'];
  const count = 2 + Math.floor(Math.random() * 2); // 2-3 hearts
  
  for(let i=0; i<count; i++){
    const heart = document.createElement('span');
    heart.className = 'floating-heart';
    heart.textContent = heartEmojis[Math.floor(Math.random() * heartEmojis.length)];
    
    // Posisi lebih teratur
    const startX = 100 + (i * 80);
    const startY = 220;
    
    heart.style.left = startX + 'px';
    heart.style.top = startY + 'px';
    heart.style.fontSize = '24px';
    heart.style.opacity = '0';
    
    wrap.appendChild(heart);
    
    setTimeout(() => {
      heart.style.opacity = '1';
      heart.style.transform = `translateY(-${120 + Math.random() * 40}px) translateX(${(Math.random() - 0.5) * 30}px)`;
      heart.style.transition = 'all 2.5s ease-out';
    }, i * 200);
    
    setTimeout(() => heart.remove(), 2800 + i * 200);
  }
}

// helper: emoji burst - hanya 1 emoji random yang rapi dan romantis (global scope)
function emojiBurst(){
  const wrap = document.querySelector('.anim-wrap');
  if (!wrap) return;
  
  // Emoji romantis yang dipilih secara random
  const emojis = [
    '❤️', '💕', '💖', '💗', '💓', '💝', '💘', '💞', // hearts
    '😘', '😍', '🥰', '😻', '💋', // love faces
    '✨', '⭐', '🌟', '💫', // sparkles
    '🌸', '🌺', '🌻', '🌷', '🌹', '🌼' // flowers
  ];
  
  // Hanya 1 emoji yang muncul
  const el = document.createElement('span'); 
  el.className='emoji-burst'; 
  el.textContent = emojis[Math.floor(Math.random()*emojis.length)];
  
  // Posisi di tengah anim-wrap
  const centerX = 140; // center of anim-wrap (280/2)
  const centerY = 140;
  
  el.style.left = (centerX - 20) + 'px'; // center dengan offset untuk ukuran emoji
  el.style.top = (centerY - 20) + 'px';
  
  // Ukuran yang pas dan rapi
  el.style.fontSize = '48px';
  
  wrap.appendChild(el);
  setTimeout(()=> {
    el.classList.add('pop');
  }, 50);
  setTimeout(()=> el.remove(), 2000);
}

window.addEventListener('load', () => {
  // multiple cute character templates (main animation will rotate) - lebih banyak variasi!
  mainAnimUrls = [
    'https://assets2.lottiefiles.com/packages/lf20_u4yrau.json', // cute hearts
    'https://assets7.lottiefiles.com/packages/lf20_jcikwtux.json', // cute character
    'https://assets5.lottiefiles.com/packages/lf20_iwmd6pyr.json', // cute animation
    'https://assets10.lottiefiles.com/packages/lf20_touohxv0.json', // wink/cheeky
    'https://assets1.lottiefiles.com/packages/lf20_jcikwtux.json', // love animation
    'https://assets3.lottiefiles.com/packages/lf20_5tkavljc.json', // cute bear
    'https://assets4.lottiefiles.com/packages/lf20_2glqweqs.json', // cute cat
    'https://assets6.lottiefiles.com/packages/lf20_qp1spzqv.json', // cute rabbit
    'https://assets8.lottiefiles.com/packages/lf20_1pxqjqps.json', // cute panda
    'https://assets9.lottiefiles.com/packages/lf20_khtt8ejx.json'  // cute dog
  ];

  // reaction animations: imut and nakal (play on demand) - lebih banyak variasi!
  reactionAnimUrls = {
    imut: [
      'https://assets2.lottiefiles.com/packages/lf20_u4yrau.json', // cute hearts
      'https://assets1.lottiefiles.com/packages/lf20_jcikwtux.json', // love
      'https://assets3.lottiefiles.com/packages/lf20_5tkavljc.json'  // cute bear
    ],
    nakal: [
      'https://assets10.lottiefiles.com/packages/lf20_touohxv0.json', // cheeky/wink
      'https://assets4.lottiefiles.com/packages/lf20_2glqweqs.json', // cute cat
      'https://assets6.lottiefiles.com/packages/lf20_qp1spzqv.json'  // cute rabbit
    ]
  };
  
  window.reactAnimImut = lottie.loadAnimation({
    container: document.getElementById('reactAnimImut'),
    renderer: 'svg',
    loop: false,
    autoplay: false,
    path: reactionAnimUrls.imut[0]
  });
  window.reactAnimNakal = lottie.loadAnimation({
    container: document.getElementById('reactAnimNakal'),
    renderer: 'svg',
    loop: false,
    autoplay: false,
    path: reactionAnimUrls.nakal[0]
  });

  // start with a random main animation
  setMainAnimation(mainAnimUrls[Math.floor(Math.random() * mainAnimUrls.length)]);

  document.getElementById('gombal').addEventListener('click', sendGombal);
  document.getElementById('share').addEventListener('click', shareGombal);
  document.getElementById('fav').addEventListener('click', toggleFavorite);
  document.getElementById('themeToggle').addEventListener('click', cycleTheme);
  document.getElementById('partnerName').addEventListener('click', editPartnerName);

  // Install prompt handling
  const installBtn = document.getElementById('installBtn');
  let deferredPrompt = null;
  window.addEventListener('beforeinstallprompt', (e) => {
    // Prevent the mini-infobar from appearing on mobile
    e.preventDefault();
    deferredPrompt = e;
    installBtn.style.display = 'inline-block';
  });

  installBtn.addEventListener('click', async () => {
    if (!deferredPrompt) return;
    deferredPrompt.prompt();
    const choice = await deferredPrompt.userChoice;
    if (choice.outcome === 'accepted') { console.log('User accepted install'); }
    deferredPrompt = null;
    installBtn.style.display = 'none';
  });

  // iOS specific hint: Safari needs manual "Add to Home Screen"
  const isiOS = /iphone|ipad|ipod/.test(navigator.userAgent.toLowerCase());
  const isInStandalone = ('standalone' in navigator) && (navigator.standalone);
  if (isiOS && !isInStandalone) {
    const hint = document.getElementById('installHint');
    hint.style.display = 'block';
  }



  document.getElementById('partnerName').addEventListener('click', editPartnerName);

  loadFavorites();
  loadPartner();
  applyTheme(getSavedTheme());
});

function getPartnerName(){ return localStorage.getItem('gombal.partnerName') || DEFAULT_NAME; }

function pickRandom() {
  const raw = phrases[Math.floor(Math.random() * phrases.length)].text;
  return raw.replace('{name}', getPartnerName());
} 

function sendGombal() {
  const t = pickRandom();
  const phraseEl = document.getElementById('phrase');
  phraseEl.textContent = t;

  // swap main character to a different random template each click
  try {
    let choice = mainAnimUrls[Math.floor(Math.random() * mainAnimUrls.length)];
    if (mainAnimUrls.length > 1 && choice === currentMainAnimUrl) {
      const alt = mainAnimUrls.filter(u => u !== currentMainAnimUrl);
      choice = alt[Math.floor(Math.random() * alt.length)];
    }
    setMainAnimation(choice);
  } catch(e){ console.warn('Main anim swap failed', e); }

  // main Lottie reaction (subtle)
  if (anim) {
    anim.setDirection(1);
    anim.play();
    setTimeout(() => { anim.pause(); }, 1400);
  }

  // always show emoji burst + random reaction animation dengan lebih banyak variasi!
  try {
    emojiBurst();
    
    // Pilih random reaction type
    const type = (Math.random() < 0.5) ? 'imut' : 'nakal';
    const containerId = (type === 'imut') ? 'reactAnimImut' : 'reactAnimNakal';
    const rEl = document.getElementById(containerId);
    
    // Ganti animasi reaction dengan random dari array
    const reactionUrls = (type === 'imut') ? reactionAnimUrls.imut : reactionAnimUrls.nakal;
    const randomReactionUrl = reactionUrls[Math.floor(Math.random() * reactionUrls.length)];
    
    // Update animasi reaction
    const animObj = (type === 'imut') ? window.reactAnimImut : window.reactAnimNakal;
    if (animObj) {
      try {
        animObj.destroy();
      } catch(e) {}
    }
    
    const newReactionAnim = lottie.loadAnimation({
      container: rEl,
      renderer: 'svg',
      loop: false,
      autoplay: false,
      path: randomReactionUrl
    });
    
    if (type === 'imut') {
      window.reactAnimImut = newReactionAnim;
    } else {
      window.reactAnimNakal = newReactionAnim;
    }
    
    // Tampilkan dengan efek yang lebih menarik
    rEl.classList.add('show','naughty');
    newReactionAnim.goToAndPlay(0, true);
    
    setTimeout(() => { rEl.classList.remove('naughty'); }, 800);
    setTimeout(() => { rEl.classList.remove('show'); }, 1500);
    
    // Tambahkan efek pulse pada card
    const card = document.querySelector('.card');
    card.classList.add('pulse-effect');
    setTimeout(() => card.classList.remove('pulse-effect'), 600);
    
    // Tambahkan efek pada foto partner
    const partnerPhoto = document.getElementById('partnerPhoto');
    if (partnerPhoto) {
      partnerPhoto.classList.add('photo-pop');
      setTimeout(() => partnerPhoto.classList.remove('photo-pop'), 500);
    }
    
  } catch(e){ console.warn('Reaction anim error', e); }

  // show phrase with small pop
  phraseEl.classList.add('show');
  setTimeout(()=> phraseEl.classList.remove('show'), 2400);

  // TTS
  if ('speechSynthesis' in window) {
    const u = new SpeechSynthesisUtterance(t);
    u.lang = 'id-ID';
    u.rate = 1;
    speechSynthesis.cancel();
    speechSynthesis.speak(u);
  }
}

// Share API
async function shareGombal() {
  const text = document.getElementById('phrase').textContent || pickRandom();
  if (navigator.share) {
    try {
      await navigator.share({ title: 'Gombal untuk Pacar', text });
    } catch (e) { console.info('Share canceled or failed', e); }
  } else {
    // fallback: copy to clipboard
    try { await navigator.clipboard.writeText(text); alert('Teks disalin: ' + text); }
    catch (e) { alert('Share/Clipboard tidak tersedia.'); }
  }
}

// Favorites (localStorage)
function loadFavorites() {
  const list = JSON.parse(localStorage.getItem('gombal.favs') || '[]');
  const ul = document.getElementById('favList'); ul.innerHTML = '';
  list.forEach((t, i) => {
    const li = document.createElement('li');
    li.textContent = t;
    const btn = document.createElement('button'); btn.textContent = 'Kirim'; btn.style.marginLeft = '8px';
    btn.onclick = () => { document.getElementById('phrase').textContent = t; speakText(t); };
    const del = document.createElement('button'); del.textContent = 'Hapus'; del.style.marginLeft='8px';
    del.onclick = () => { removeFav(i); };
    li.appendChild(btn); li.appendChild(del);
    ul.appendChild(li);
  });
}

function toggleFavorite() {
  const text = document.getElementById('phrase').textContent || pickRandom();
  let list = JSON.parse(localStorage.getItem('gombal.favs') || '[]');
  if (!list.includes(text)) { list.unshift(text); localStorage.setItem('gombal.favs', JSON.stringify(list)); loadFavorites(); alert('Disimpan ke favorit ❤️'); }
  else { alert('Sudah ada di favorit'); }
}
function removeFav(index) { let list = JSON.parse(localStorage.getItem('gombal.favs') || '[]'); list.splice(index,1); localStorage.setItem('gombal.favs', JSON.stringify(list)); loadFavorites(); }

function speakText(t){ if ('speechSynthesis' in window) { const u = new SpeechSynthesisUtterance(t); u.lang='id-ID'; speechSynthesis.cancel(); speechSynthesis.speak(u); }}

// Partner photo & name
function loadPartner(){
  const name = localStorage.getItem('gombal.partnerName') || DEFAULT_NAME;
  document.getElementById('partnerName').textContent = name;
}

function editPartnerName(){
  const cur = getPartnerName();
  const n = prompt('Nama pacar:', cur);
  if (n && n.trim()) { localStorage.setItem('gombal.partnerName', n.trim()); document.getElementById('partnerName').textContent = n.trim(); }
}

// Theme handling
function getSavedTheme(){ return localStorage.getItem('gombal.theme') || 'pink'; }
function applyTheme(t){ document.body.classList.remove('theme-pink','theme-purple','theme-dark'); document.body.classList.add('theme-' + t); localStorage.setItem('gombal.theme', t); }
function cycleTheme(){ const order = ['pink','purple','dark']; const cur = getSavedTheme(); const next = order[(order.indexOf(cur) + 1) % order.length]; applyTheme(next); alert('Tema: ' + next); }



// Register service worker for PWA
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./service-worker.js').then(()=>console.log('SW registered')).catch(()=>console.log('SW registration failed'));
  });
}