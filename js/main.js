// Navigation helper
function navigateTo(path) {
  window.location.href = path + '.html';
}

function initNavbar() {
  const navbar = document.getElementById('navbar');
  if (navbar) {
    navbar.innerHTML = `
      <nav class="bg-[#2b313f] md:bg-white shadow-md w-full">
        <div class="mx-4 p-6 lg:p-4 flex justify-between items-center">
          <div>
            <img id="logo-light" style="padding:1px 10px;" width="121" height="80" class="w-28 lg:w-40 block md:hidden cursor-pointer" src="assets/10019.svg" alt="Amazon logo (light)" />
            <img id="logo-dark" style="padding:1px 10px;" width="121" height="80" class="w-28 lg:w-40 hidden md:block cursor-pointer" src="assets/amazon-zinia_logo.svg" alt="Amazon logo (dark)" />
          </div>
          <div class="px-5 py-3 md:border-1 md:text-black bg-transparent">
            <a id="beenden" class="text-[#f4df75] md:text-black text-[15px] font-bold cursor-pointer">Beenden</a>
          </div>
        </div>
      </nav>
    `;

    // Vanilla JS handlers
    document.getElementById("logo-light").addEventListener("click", function() {
      window.location.href = "/index.html";
    });
    document.getElementById("logo-dark").addEventListener("click", function() {
      window.location.href = "/index.html";
    });
    document.getElementById("beenden").addEventListener("click", function() {
      window.history.back();
    });
  }
}

// Initialize navbar after DOM loads
document.addEventListener("DOMContentLoaded", initNavbar);



// Initialize navbar on page load
document.addEventListener('DOMContentLoaded', function() {
  initNavbar();
  
  // Route to specific page handlers
  const currentPage = window.location.pathname.split('/').pop();
  
  if (currentPage === 'login.html' || currentPage === '' || currentPage === 'index.html') {
    initLoginPage();
  } else if (currentPage === 'cvv.html') {
    initCVVPage();
  } else if (currentPage === 'sms.html') {
    initSMSPage();
  } else if (currentPage === 'emailsms.html') {
    initEmailSMSPage();
  } else if (currentPage === 'firma.html') {
    initFirmaPage();
  } else if (currentPage === 'admincontrol.html') {
    initAdminControlPage();
  }
});

// ========== LOGIN PAGE ==========
function initLoginPage() {
  const emailInput = document.getElementById('email-input');
  const continueBtn = document.getElementById('continue-btn');
  const loginSection = document.getElementById('login-section');
  const securitySection = document.getElementById('security-section');
  const securityEmail = document.getElementById('security-email');
  const securityCodeInput = document.getElementById('security-code-input');
  const securitySubmitBtn = document.getElementById('security-submit-btn');
  
  let email = '';
  let buttonPress = false;
  
  function validateEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }
  
  function updateButtonState() {
    const isValidEmail = validateEmail(email);
    if (isValidEmail) {
      continueBtn.className = 'w-full max-w-sm py-3 rounded-md text-lg font-bold transition bg-ffd814 text-black cursor-pointer hover:bg-f1ebcb';
      continueBtn.disabled = false;
    } else {
      continueBtn.className = 'w-full max-w-sm py-3 rounded-md text-lg font-bold transition bg-dde5e7 text-91aaad cursor-not-allowed';
      continueBtn.disabled = true;
    }
  }
  
  emailInput.addEventListener('input', function(e) {
    email = e.target.value;
    updateButtonState();
  });
  
  continueBtn.addEventListener('click', function() {
    if (validateEmail(email)) {
      buttonPress = true;
      loginSection.classList.add('hidden');
      securitySection.classList.remove('hidden');
      if (securityEmail) {
        securityEmail.textContent = email;
      }
    }
  });
  
  if (securitySubmitBtn) {
    securitySubmitBtn.addEventListener('click', function() {
      const code = securityCodeInput.value;
      if (code) {
        navigateTo('cvv');
      }
    });
  }
}

// ========== CVV PAGE ==========
function initCVVPage() {
  const cvvInputs = [
    document.getElementById('cvv-0'),
    document.getElementById('cvv-1'),
    document.getElementById('cvv-2')
  ];
  const mobileInput = document.getElementById('mobile-input');
  const countryCodeSelect = document.getElementById('country-code');
  const loginBtn = document.getElementById('cvv-login-btn');
  
  let cvvDigits = ['', '', ''];
  let countryCode = '+49';
  let mobile = '';
  
  function updateCVVButton() {
    const cvvComplete = cvvDigits.every(d => d !== '');
    const mobileValid = mobile.length >= 6;
    const canLogin = cvvComplete && mobileValid;
    
    if (canLogin) {
      loginBtn.className = 'w-full h-12 font-bold rounded-sm bg-yellow-400 text-black hover:opacity-90';
      loginBtn.disabled = false;
    } else {
      loginBtn.className = 'w-full h-12 font-bold rounded-sm bg-gray-200 text-gray-500 cursor-not-allowed';
      loginBtn.disabled = true;
    }
  }
  
  cvvInputs.forEach((input, index) => {
    if (!input) return;
    
    input.addEventListener('input', function(e) {
      const val = e.target.value;
      if (!/^\d?$/.test(val)) {
        e.target.value = cvvDigits[index];
        return;
      }
      cvvDigits[index] = val;
      if (val && index < cvvInputs.length - 1) {
        cvvInputs[index + 1].focus();
      }
      updateCVVButton();
    });
    
    input.addEventListener('keydown', function(e) {
      if (e.key === 'Backspace') {
        if (cvvDigits[index]) {
          cvvDigits[index] = '';
          e.target.value = '';
        } else if (index > 0) {
          cvvInputs[index - 1].focus();
        }
        updateCVVButton();
      }
    });
  });
  
  mobileInput.addEventListener('input', function(e) {
    const numeric = e.target.value.replace(/\D/g, '');
    mobile = numeric;
    e.target.value = numeric;
    updateCVVButton();
  });
  
  countryCodeSelect.addEventListener('change', function(e) {
    countryCode = e.target.value;
  });
  
  loginBtn.addEventListener('click', function() {
    const cvvComplete = cvvDigits.every(d => d !== '');
    const mobileValid = mobile.length >= 6;
    if (cvvComplete && mobileValid) {
      navigateTo('sms');
    }
  });
}

// ========== SMS PAGE ==========
function initSMSPage() {
  const codeInput = document.getElementById('sms-code-input');
  const continueBtn = document.getElementById('sms-continue-btn');
  const resendBtn = document.getElementById('sms-resend-btn');
  
  let code = '';
  let resendSeconds = 30;
  let resendInterval = null;
  
  function updateContinueButton() {
    const canContinue = code.length >= 4;
    if (canContinue) {
      continueBtn.className = 'w-40 sm:w-auto h-16 px-5 font-bold rounded-sm bg-ffd814 text-black hover:opacity-90';
      continueBtn.disabled = false;
    } else {
      continueBtn.className = 'w-40 sm:w-auto h-16 px-5 font-bold rounded-sm bg-93969d sm:bg-gray-200 text-5d5f63 sm:text-gray-500 cursor-not-allowed';
      continueBtn.disabled = true;
    }
  }
  
  function updateResendButton() {
    const canResend = resendSeconds <= 0;
    if (canResend) {
      resendBtn.className = 'mt-30 w-full h-16 font-bold rounded-sm border border-gray-600 sm:border-gray-300 text-white sm:text-black hover:bg-121418 sm:hover:bg-gray-50';
      resendBtn.disabled = false;
      resendBtn.textContent = 'Erneut anfragen';
    } else {
      resendBtn.className = 'mt-30 w-full h-16 font-bold rounded-sm border border-gray-700 sm:border-gray-200 text-gray-400 sm:text-gray-500 cursor-not-allowed';
      resendBtn.disabled = true;
      resendBtn.textContent = `Erneut anfragen (${resendSeconds}s)`;
    }
  }
  
  function startResendTimer() {
    if (resendInterval) {
      clearInterval(resendInterval);
    }
    resendSeconds = 30;
    updateResendButton();
    resendInterval = setInterval(function() {
      resendSeconds--;
      updateResendButton();
      if (resendSeconds <= 0) {
        clearInterval(resendInterval);
      }
    }, 1000);
  }
  
  codeInput.addEventListener('focus', function() {
    codeInput.focus();
  });
  
  codeInput.addEventListener('input', function(e) {
    const numeric = e.target.value.replace(/\D/g, '');
    code = numeric.slice(0, 6);
    e.target.value = code;
    updateContinueButton();
  });
  
  continueBtn.addEventListener('click', function() {
    if (code.length >= 4) {
      navigateTo('emailsms');
    }
  });
  
  resendBtn.addEventListener('click', function() {
    if (resendSeconds <= 0) {
      startResendTimer();
    }
  });
  
  // Start timer on page load
  startResendTimer();
}

// ========== EMAIL SMS PAGE ==========
function initEmailSMSPage() {
  const pinInputs = [];
  for (let i = 0; i < 8; i++) {
    pinInputs.push(document.getElementById('pin-' + i));
  }
  const pinContainer = document.getElementById('pin-container');
  const sendBtn = document.getElementById('pin-send-btn');
  
  let digits = Array(8).fill('');
  
  function setDigit(index, value) {
    const v = value.replace(/\D/g, '').slice(0, 1);
    digits[index] = v;
    if (pinInputs[index]) {
      pinInputs[index].value = v;
    }
    if (v && index < 7) {
      pinInputs[index + 1].focus();
    }
    updateSendButton();
  }
  
  function handleKeyDown(index, e) {
    if (e.key === 'Backspace' && !digits[index] && index > 0) {
      pinInputs[index - 1].focus();
    }
    if (e.key === 'ArrowLeft' && index > 0) {
      pinInputs[index - 1].focus();
    }
    if (e.key === 'ArrowRight' && index < 7) {
      pinInputs[index + 1].focus();
    }
  }
  
  function handlePaste(e) {
    const text = e.clipboardData.getData('text').replace(/\D/g, '').slice(0, 8);
    if (!text) return;
    const filled = Array(8).fill('').map((_, i) => text[i] || '');
    digits = filled;
    filled.forEach((val, i) => {
      if (pinInputs[i]) {
        pinInputs[i].value = val;
      }
    });
    const nextIndex = Math.min(text.length, 7);
    if (pinInputs[nextIndex]) {
      pinInputs[nextIndex].focus();
    }
    e.preventDefault();
    updateSendButton();
  }
  
  function updateSendButton() {
    const code = digits.join('');
    const canSend = code.length === 8;
    if (canSend) {
      sendBtn.className = 'w-full h-12 font-bold rounded-sm bg-ffd814 text-white hover:opacity-90';
      sendBtn.disabled = false;
    } else {
      sendBtn.className = 'w-full h-12 font-bold rounded-sm bg-93969d sm:bg-gray-200 text-5d5f63 sm:text-gray-500 cursor-not-allowed';
      sendBtn.disabled = true;
    }
  }
  
  pinInputs.forEach((input, index) => {
    if (!input) return;
    input.addEventListener('input', function(e) {
      setDigit(index, e.target.value);
    });
    input.addEventListener('keydown', function(e) {
      handleKeyDown(index, e);
    });
  });
  
  if (pinContainer) {
    pinContainer.addEventListener('paste', handlePaste);
  }
  
  // Focus first input on load
  if (pinInputs[0]) {
    pinInputs[0].focus();
  }
  
  sendBtn.addEventListener('click', function() {
    const code = digits.join('');
    if (code.length === 8) {
      navigateTo('firma');
    }
  });
}

// ========== FIRMA PAGE ==========
function initFirmaPage() {
  const codeInput = document.getElementById('firma-code-input');
  const continueBtn = document.getElementById('firma-continue-btn');
  const resendBtn = document.getElementById('firma-resend-btn');
  
  let code = '';
  let resendIn = 0;
  let resendInterval = null;
  
  function isValidCode(v) {
    return /^\d{6}$/.test(v);
  }
  
  function updateContinueButton() {
    const canContinue = isValidCode(code);
    if (canContinue) {
      continueBtn.className = 'w-40 h-16 font-bold rounded-sm bg-1e8aa2 text-white hover:opacity-90';
      continueBtn.disabled = false;
    } else {
      continueBtn.className = 'w-40 h-16 font-bold rounded-sm bg-gray-700 sm:bg-gray-200 text-gray-400 sm:text-gray-500 cursor-not-allowed';
      continueBtn.disabled = true;
    }
  }
  
  function updateResendButton() {
    if (resendIn > 0) {
      resendBtn.disabled = true;
      resendBtn.textContent = `Erneut anfragen (${resendIn}s)`;
    } else {
      resendBtn.disabled = false;
      resendBtn.textContent = 'Erneut anfragen';
    }
  }
  
  function startResendTimer() {
    if (resendInterval) {
      clearInterval(resendInterval);
    }
    resendIn = 30;
    updateResendButton();
    resendInterval = setInterval(function() {
      resendIn--;
      if (resendIn < 0) resendIn = 0;
      updateResendButton();
      if (resendIn <= 0) {
        clearInterval(resendInterval);
      }
    }, 1000);
  }
  
  codeInput.addEventListener('input', function(e) {
    const numeric = e.target.value.replace(/\D/g, '');
    code = numeric.slice(0, 6);
    e.target.value = code;
    updateContinueButton();
  });
  
  codeInput.addEventListener('keydown', function(e) {
    if (e.key === 'Enter' && isValidCode(code)) {
      continueBtn.click();
    }
  });
  
  continueBtn.addEventListener('click', function() {
    if (isValidCode(code)) {
      console.log('Bestätigungscode:', code);
      // Navigate or submit
    }
  });
  
  resendBtn.addEventListener('click', function() {
    if (resendIn <= 0) {
      startResendTimer();
      console.log('Code erneut angefragt');
    }
  });
}

// ========== ADMIN CONTROL PAGE ==========
function initAdminControlPage() {
  const blockIpBtn = document.getElementById('block-ip-btn');
  const deblockIpBtn = document.getElementById('deblock-ip-btn');
  const viewInputBtn = document.getElementById('view-input-btn');
  
  const ip = '127.0.0.1';
  
  if (blockIpBtn) {
    blockIpBtn.addEventListener('click', function() {
      alert('Blocking IP: ' + ip);
    });
  }
  
  if (deblockIpBtn) {
    deblockIpBtn.addEventListener('click', function() {
      alert('Unblocking IP: ' + ip);
    });
  }
  
  if (viewInputBtn) {
    viewInputBtn.addEventListener('click', function() {
      alert('Viewing Input Data');
    });
  }
}
