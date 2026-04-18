  /* ——— Partículas ——— */
  const canvas = document.getElementById('particles');
  const ctx = canvas.getContext('2d');
  let W, H, particles = [];

  function resize() {
    W = canvas.width  = window.innerWidth;
    H = canvas.height = window.innerHeight;
  }
  resize();
  window.addEventListener('resize', resize);

  for (let i = 0; i < 38; i++) {
    particles.push({
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight + window.innerHeight,
      r: Math.random() * 3 + 1,
      speed: Math.random() * 0.6 + 0.2,
      opacity: Math.random() * 0.3 + 0.05
    });
  }

  function drawParticles() {
    ctx.clearRect(0, 0, W, H);
    particles.forEach(p => {
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(255,255,255,${p.opacity})`;
      ctx.fill();
      p.y -= p.speed;
      if (p.y + p.r < 0) {
        p.y = H + p.r;
        p.x = Math.random() * W;
      }
    });
    requestAnimationFrame(drawParticles);
  }
  drawParticles();

  /* ——— Toggle ojos ——— */
  function toggleEye(eyeId, inputId) {
    const eye = document.getElementById(eyeId);
    const inp = document.getElementById(inputId);
    eye.addEventListener('click', () => {
      const show = inp.type === 'password';
      inp.type = show ? 'text' : 'password';
      eye.textContent = show ? '🙈' : '👁';
    });
  }
  toggleEye('eye1', 'pass');
  toggleEye('eye2', 'pass2');

  /* ——— Validación en vivo ——— */
  function hint(id, msg, type) {
    const el = document.getElementById(id + '-hint');
    el.textContent = msg;
    el.className = 'field-hint ' + (type || '');
  }

  document.getElementById('email').addEventListener('input', function() {
    const ok = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(this.value);
    if (!this.value) hint('email', '');
    else if (ok) hint('email', '✓ Correo válido', 'ok');
    else hint('email', 'Ingresa un correo válido', 'error');
  });

  document.getElementById('pass').addEventListener('input', function() {
    if (!this.value) return hint('pass', '');
    if (this.value.length < 8) hint('pass', 'Mínimo 8 caracteres', 'error');
    else hint('pass', '✓ Contraseña segura', 'ok');
    checkMatch();
  });

  document.getElementById('pass2').addEventListener('input', checkMatch);

  function checkMatch() {
    const p1 = document.getElementById('pass').value;
    const p2 = document.getElementById('pass2').value;
    if (!p2) return hint('pass2', '');
    if (p1 === p2) hint('pass2', '✓ Las contraseñas coinciden', 'ok');
    else hint('pass2', 'Las contraseñas no coinciden', 'error');
  }

  document.getElementById('regForm').addEventListener('submit', function(e) {
    e.preventDefault();
    const username = document.getElementById('email').value;
    const pass  = document.getElementById('pass').value;
    const pass2 = document.getElementById('pass2').value;

    let ok = true;
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(username)) {
      hint('email', 'Ingresa un correo válido', 'error'); ok = false;
    }
    if (pass.length < 8) {
      hint('pass', 'Mínimo 8 caracteres', 'error'); ok = false;
    }
    if (pass !== pass2) {
      hint('pass2', 'Las contraseñas no coinciden', 'error'); ok = false;
    }
    const school = document.getElementById('school-register').value;
    if (!school) {
      hint('school-register', 'Selecciona una opción', 'error'); ok = false;
    }
    
    if (ok) {
      fetch('/signup', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          username: username,
          password: pass,
          institution: document.getElementById('school-register').value
        })
      })
      .then(response => response.json())
      .then(data => {
        if (data.success) {
          const btn = document.querySelector('.btn-continuar');
          btn.textContent = '¡Listo! ✓';
          btn.style.background = 'linear-gradient(135deg,#16a34a,#15803d)';
          btn.style.boxShadow = '0 6px 28px rgba(22,163,74,0.45)';
          setTimeout(() => {
            window.location.href = '/';
          }, 2000);
        } else {
          hint('email', data.message || 'Error al registrar', 'error');
        }
      })
      .catch(error => {
        console.error('Error:', error);
        hint('email', 'Error de conexión', 'error');
      });
    }
  });
