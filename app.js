/**
 * BÓI KIỀU - APPLICATION LOGIC & CONTROLLER (Nhóm 6)
 * Quản lý màn hình chào 3s (Welcome Screen), nghi thức gieo quẻ, hi ứng giấy Dó loang mực, 
 * render kết quả luận giải tâm lý 8 phần chuyên sâu, tạo ảnh Postcard và chia sẻ.
 */

let oracleEngine = null;
let currentDrawnCard = null;
let welcomeTimer = null;
let countdownInterval = null;

// Khởi tạo ứng dụng khi DOM đã sẵn sàng
document.addEventListener('DOMContentLoaded', () => {
  oracleEngine = new KieuOracleEngine(TRUYEN_KIEU_DATABASE);
  console.log('Bói Kiều Engine initialized by Nhóm 6.');
  initWelcomeScreen();
});

/**
 * Khởi tạo Màn hình chào với đếm ngược 3 giây
 */
function initWelcomeScreen() {
  let secondsLeft = 3;
  const countdownEl = document.getElementById('countdown-timer');

  countdownInterval = setInterval(() => {
    secondsLeft--;
    if (countdownEl) countdownEl.innerText = secondsLeft;
    if (secondsLeft <= 0) {
      clearInterval(countdownInterval);
      enterMainApp();
    }
  }, 1000);
}

/**
 * Chuyển từ Màn hình chào sang Giao diện chính với hiệu ứng fade mượt mà
 */
function enterMainApp() {
  if (countdownInterval) clearInterval(countdownInterval);
  if (welcomeTimer) clearTimeout(welcomeTimer);

  const welcomeOverlay = document.getElementById('welcome-screen');
  const mainApp = document.getElementById('app');

  if (welcomeOverlay && !welcomeOverlay.classList.contains('fade-out')) {
    welcomeOverlay.classList.add('fade-out');

    setTimeout(() => {
      welcomeOverlay.style.display = 'none';
      if (mainApp) {
        mainApp.classList.remove('hidden');
        mainApp.style.opacity = '0';
        mainApp.style.transition = 'opacity 0.8s ease';
        setTimeout(() => { mainApp.style.opacity = '1'; }, 50);
      }
    }, 800);
  }
}

/**
 * Thực hiện gieo quẻ Bói Kiều
 */
function triggerDivination() {
  const ritualSection = document.getElementById('ritual-section');
  const loadingSection = document.getElementById('loading-section');
  const resultSection = document.getElementById('result-section');

  // 1. Phát âm thanh chuông ngân truyền thống qua Web Audio API
  playTraditionalChimeSound();

  // 2. Chuyển sang màn hình loading / cuộn giấy dó mở ra
  ritualSection.classList.add('hidden');
  resultSection.classList.add('hidden');
  loadingSection.classList.remove('hidden');

  // 3. Rút quẻ không trùng lặp từ KieuOracleEngine
  currentDrawnCard = oracleEngine.drawCard();

  // 4. Giả lập thời gian nghi thức 1.5 giây (loang mực & cuộn giấy)
  setTimeout(() => {
    renderOracleResult(currentDrawnCard);

    loadingSection.classList.add('hidden');
    resultSection.classList.remove('hidden');

    // Cuộn mượt lên vị trí kết quả
    resultSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, 1500);
}

/**
 * Render đầy đủ 8 thành phần kết quả luận giải tâm lý & văn học
 */
function renderOracleResult(card) {
  // A. Câu Kiều nguyên văn
  const poemTextContainer = document.getElementById('poem-text');
  poemTextContainer.innerHTML = card.verses
    .map(line => `<span class="poem-line">${escapeHTML(line)}</span>`)
    .join('');

  // B. Vị trí trong Truyện Kiều
  document.getElementById('poem-location').innerText = card.location;

  // C. 1. Ngữ cảnh gốc
  document.getElementById('result-context').innerText = card.context;

  // D. 2. Ý nghĩa biểu tượng
  document.getElementById('result-symbolism').innerText = card.symbolism;

  // E. 3. Trạng thái tâm lý & Luận giải hiện tại
  document.getElementById('result-psych-state').innerText = card.psychState;
  document.getElementById('result-interpretation').innerText = card.interpretation;

  // F. 4. Năng lượng & Điểm mạnh (3-5 ý)
  const strengthsUl = document.getElementById('result-strengths');
  strengthsUl.innerHTML = card.strengths
    .map(item => `<li>${escapeHTML(item)}</li>`)
    .join('');

  // G. 5. Cảnh báo & Điều cần cẩn trọng (3-5 ý)
  const cautionsUl = document.getElementById('result-cautions');
  cautionsUl.innerHTML = card.cautions
    .map(item => `<li>${escapeHTML(item)}</li>`)
    .join('');

  // H. 6. Lời khuyên ứng xử cụ thể (5 ý)
  const adviceUl = document.getElementById('result-advice');
  adviceUl.innerHTML = card.advice
    .map(item => `<li>${escapeHTML(item)}</li>`)
    .join('');

  // I. 7. Hành động cụ thể nên làm ngay (4 pills)
  const actionsContainer = document.getElementById('result-actions');
  actionsContainer.innerHTML = card.immediateActions
    .map(action => `<span class="action-pill"><i class="fa-solid fa-check"></i> ${escapeHTML(action)}</span>`)
    .join('');

  // J. 8. Câu truyền cảm hứng
  document.getElementById('result-quote').innerText = `"${card.inspirationalQuote}"`;
}

/**
 * Quay trở lại màn hình gieo quẻ
 */
function resetToRitual() {
  document.getElementById('result-section').classList.add('hidden');
  document.getElementById('ritual-section').classList.remove('hidden');

  // Xóa nội dung nhập suy ngẫm cũ
  const textarea = document.getElementById('reflection-input');
  if (textarea) textarea.value = '';

  // Cuộn mượt về đầu trang
  document.getElementById('ritual-section').scrollIntoView({ behavior: 'smooth', block: 'start' });
}

/**
 * Chia sẻ câu Kiều qua Web Share API hoặc Copy Khay nhớ tạm
 */
function sharePoem() {
  if (!currentDrawnCard) return;

  const shareText = `📜 [BÓI KIỀU - Lời nhắn từ hơn ba trăm năm trước]\n\n"${currentDrawnCard.verses.join('\n')}"\n\n📌 Vị trí: ${currentDrawnCard.location}\n💡 ${currentDrawnCard.psychState}\n✨ Truyền cảm hứng: "${currentDrawnCard.inspirationalQuote}"\n\nTrải nghiệm Bói Kiều cùng Nhóm 6 tại: ${window.location.href}`;

  if (navigator.share) {
    navigator.share({
      title: 'BÓI KIỀU – Lời nhắn từ Truyện Kiều',
      text: shareText,
      url: window.location.href
    }).catch(err => {
      console.log('Share canceled or failed', err);
    });
  } else {
    // Copy to clipboard fallback
    navigator.clipboard.writeText(shareText).then(() => {
      showToast('Đã sao chép câu Kiều vào khay nhớ tạm!');
    }).catch(() => {
      showToast('Không thể sao chép tự động. Vui lòng chọn và chép tay.');
    });
  }
}

/**
 * Hiển thị Modal Postcard Thư Họa
 */
function generatePostcard() {
  if (!currentDrawnCard) return;

  const modalPoem = document.getElementById('postcard-poem');
  const modalLocation = document.getElementById('postcard-location');
  const modalQuote = document.getElementById('postcard-quote');

  modalPoem.innerHTML = currentDrawnCard.verses
    .map(line => `<span class="poem-line">${escapeHTML(line)}</span>`)
    .join('');

  modalLocation.innerText = `— ${currentDrawnCard.location} —`;
  modalQuote.innerText = `"${currentDrawnCard.inspirationalQuote}"`;

  const modal = document.getElementById('postcard-modal');
  modal.classList.remove('hidden');
}

/**
 * Đóng Modal Postcard
 */
function closePostcardModal() {
  const modal = document.getElementById('postcard-modal');
  modal.classList.add('hidden');
}

/**
 * Xuất ảnh Postcard bằng html2canvas
 */
function downloadPostcardImage() {
  const target = document.getElementById('postcard-canvas-target');
  if (!target || typeof html2canvas === 'undefined') {
    showToast('Đang tải thư viện ảnh, vui lòng thử lại sau giây lát!');
    return;
  }

  showToast('Đang khởi tạo ảnh Postcard...');

  html2canvas(target, {
    scale: 2, // Độ phân giải cao High-DPI
    useCORS: true,
    backgroundColor: '#FBF8F1'
  }).then(canvas => {
    const link = document.createElement('a');
    link.download = `Boi-Kieu-Postcard-${Date.now()}.png`;
    link.href = canvas.toDataURL('image/png');
    link.click();
    showToast('Tải ảnh Postcard thành công!');
  }).catch(err => {
    console.error('Error generating canvas:', err);
    showToast('Lỗi khi tạo ảnh. Vui lòng thử lại!');
  });
}

/**
 * Web Audio API: Phát tiếng chuông ngũ âm truyền thống nhẹ nhàng
 */
function playTraditionalChimeSound() {
  try {
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    if (!AudioContext) return;

    const ctx = new AudioContext();
    
    // Tạo 2 dao động hòa âm (chime sound)
    const osc1 = ctx.createOscillator();
    const osc2 = ctx.createOscillator();
    const gainNode = ctx.createGain();

    osc1.type = 'sine';
    osc2.type = 'sine';

    // Nốt nhạc âm hưởng đàn tranh (A4 = 440Hz, E5 = 659.25Hz)
    osc1.frequency.setValueAtTime(440, ctx.currentTime);
    osc2.frequency.setValueAtTime(659.25, ctx.currentTime);

    // Fade out âm thanh êm dịu trong 1.8s
    gainNode.gain.setValueAtTime(0.15, ctx.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 1.8);

    osc1.connect(gainNode);
    osc2.connect(gainNode);
    gainNode.connect(ctx.destination);

    osc1.start();
    osc2.start();

    osc1.stop(ctx.currentTime + 1.8);
    osc2.stop(ctx.currentTime + 1.8);
  } catch (e) {
    // Trình duyệt không hỗ trợ tự động phát audio, bỏ qua êm thắm
  }
}

/**
 * Hiển thị Toast Notification
 */
function showToast(message) {
  const container = document.getElementById('toast-container');
  if (!container) return;

  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.innerHTML = `<i class="fa-solid fa-circle-info"></i> <span>${escapeHTML(message)}</span>`;

  container.appendChild(toast);

  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateY(10px)';
    toast.style.transition = 'all 0.3s ease';
    setTimeout(() => toast.remove(), 300);
  }, 2500);
}

/**
 * Escape HTML để phòng ngừa XSS
 */
function escapeHTML(str) {
  return str.replace(/[&<>'"]/g, 
    tag => ({
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      "'": '&#39;',
      '"': '&quot;'
    }[tag] || tag)
  );
}
