<template>
  <div class="app-shell">

    <!-- NAVBAR -->
    <nav class="navbar">
      <router-link to="/" class="logo">
        <span class="logo-icon">₡</span>
        Te <span class="logo-accent">Cambio</span>
      </router-link>

      <div class="nav-center" v-if="clienteRegistrado">
        <span class="nav-user">👤 {{ clienteTelefono }}</span>
      </div>

      <div class="nav-right">
        <a href="https://wa.me/56965362012" target="_blank" class="nav-wa">
          <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor">
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
          </svg>
          Ayuda
        </a>
        <button class="nav-enviar" @click="$router.push('/enviar')">Enviar Dinero →</button>
      </div>
    </nav>

    <main><router-view /></main>

    <footer class="footer">
      <div class="footer-inner">
        <span class="footer-logo">Te <span>Cambio</span></span>
        <span>© 2025 · Remesas internacionales</span>
        <a href="https://wa.me/56965362012" target="_blank">+56 9 6536 2012</a>
      </div>
    </footer>

    <!-- TOAST -->
    <div v-if="toast" class="toast">{{ toast }}</div>
  </div>
</template>

<script>
export default {
  name: 'App',
  data() {
    return {
      toast: null,
      toastTimer: null,
      clienteRegistrado: false,
      clienteTelefono: '',
    }
  },
  methods: {
    showToast(msg) {
      this.toast = msg
      clearTimeout(this.toastTimer)
      this.toastTimer = setTimeout(() => { this.toast = null }, 2800)
    },
    registrarCliente(tel) {
      this.clienteRegistrado = true
      this.clienteTelefono = tel
    }
  },
  provide() {
    return {
      showToast: this.showToast,
      registrarCliente: this.registrarCliente,
      getCliente: () => ({ registrado: this.clienteRegistrado, telefono: this.clienteTelefono })
    }
  }
}
</script>

<style>
/* ===================== VARIABLES ===================== */
:root {
  --v: #00D4A0;
  --v2: #00A87D;
  --v3: rgba(0,212,160,0.12);
  --az: #080F1E;
  --az2: #0E1B30;
  --az3: #162540;
  --az4: #1E3050;
  --bl: #F0FAF7;
  --gr: #7A90A8;
  --gr2: rgba(255,255,255,0.08);
  --ac: #FFD166;
  --ro: #FF5277;
  --font-h: 'Syne', sans-serif;
  --font-b: 'DM Sans', sans-serif;
  --r: 14px;
  --r2: 20px;
  --sh: 0 8px 40px rgba(0,0,0,0.35);
  --sh2: 0 0 0 1px rgba(0,212,160,0.25), 0 8px 32px rgba(0,212,160,0.1);
}

*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
html { scroll-behavior: smooth; }
body {
  font-family: var(--font-b);
  background: var(--az);
  color: var(--bl);
  min-height: 100vh;
  -webkit-font-smoothing: antialiased;
}
::-webkit-scrollbar { width: 5px; }
::-webkit-scrollbar-thumb { background: var(--v); border-radius: 3px; }

.app-shell { display: flex; flex-direction: column; min-height: 100vh; }
main { flex: 1; }

/* ===================== NAVBAR ===================== */
.navbar {
  position: sticky; top: 0; z-index: 200;
  height: 64px; padding: 0 28px;
  display: flex; align-items: center; justify-content: space-between;
  background: rgba(8,15,30,0.9);
  backdrop-filter: blur(20px);
  border-bottom: 1px solid rgba(0,212,160,0.15);
}
.logo {
  display: flex; align-items: center; gap: 10px;
  font-family: var(--font-h); font-size: 1.35rem; font-weight: 800;
  color: var(--bl); text-decoration: none; letter-spacing: -0.5px;
}
.logo-icon {
  width: 34px; height: 34px; border-radius: 10px;
  background: linear-gradient(135deg, var(--v), var(--v2));
  display: flex; align-items: center; justify-content: center;
  font-size: 1rem; color: var(--az); font-weight: 900;
}
.logo-accent { color: var(--v); margin-left: 2px; }
.nav-user { font-size: 0.82rem; color: var(--v); background: var(--v3); border: 1px solid rgba(0,212,160,0.25); padding: 5px 13px; border-radius: 50px; }
.nav-right { display: flex; gap: 10px; align-items: center; }
.nav-wa {
  display: inline-flex; align-items: center; gap: 7px;
  background: rgba(37,211,102,0.1); border: 1px solid rgba(37,211,102,0.3);
  color: #25D366; font-size: 0.85rem; font-weight: 600;
  padding: 8px 16px; border-radius: 50px; text-decoration: none; transition: all 0.2s;
}
.nav-wa:hover { background: rgba(37,211,102,0.2); }
.nav-enviar {
  background: linear-gradient(135deg, var(--v), var(--v2));
  color: var(--az); font-family: var(--font-h); font-weight: 700;
  font-size: 0.88rem; padding: 9px 20px; border-radius: 50px;
  border: none; cursor: pointer; transition: all 0.2s;
}
.nav-enviar:hover { opacity: 0.9; transform: translateY(-1px); }

/* ===================== FOOTER ===================== */
.footer {
  background: rgba(0,0,0,0.4);
  border-top: 1px solid rgba(255,255,255,0.05);
  padding: 18px 28px;
}
.footer-inner {
  max-width: 1100px; margin: 0 auto;
  display: flex; align-items: center; justify-content: space-between;
  flex-wrap: wrap; gap: 8px;
  font-size: 0.8rem; color: var(--gr);
}
.footer-logo { font-family: var(--font-h); font-weight: 700; color: var(--bl); }
.footer-logo span { color: var(--v); }
.footer a { color: var(--v); text-decoration: none; }

/* ===================== TOAST ===================== */
.toast {
  position: fixed; bottom: 28px; left: 50%; transform: translateX(-50%);
  background: var(--v); color: var(--az);
  padding: 11px 24px; border-radius: 50px;
  font-weight: 700; font-size: 0.88rem;
  animation: toastIn 0.3s ease; z-index: 9999;
  white-space: nowrap; box-shadow: 0 4px 20px rgba(0,212,160,0.4);
}
@keyframes toastIn { from{opacity:0;transform:translateX(-50%) translateY(16px)} to{opacity:1;transform:translateX(-50%) translateY(0)} }

/* ===================== GLOBALES ===================== */
.form-card {
  background: var(--az2);
  border: 1px solid rgba(255,255,255,0.07);
  border-radius: var(--r2); padding: 22px; margin-bottom: 14px;
  box-shadow: var(--sh);
}
.form-group { margin-bottom: 16px; }
.form-label {
  font-size: 0.72rem; color: var(--gr); text-transform: uppercase;
  letter-spacing: 1px; display: block; margin-bottom: 7px; font-weight: 600;
}
.form-input, .form-select {
  width: 100%; background: rgba(255,255,255,0.05);
  border: 1.5px solid rgba(255,255,255,0.09);
  border-radius: var(--r); padding: 13px 15px;
  color: var(--bl); font-family: var(--font-b); font-size: 0.95rem;
  outline: none; transition: border-color 0.2s, box-shadow 0.2s;
}
.form-input:focus, .form-select:focus {
  border-color: var(--v);
  box-shadow: 0 0 0 3px rgba(0,212,160,0.1);
}
.form-input::placeholder { color: rgba(255,255,255,0.2); }
.form-select option { background: var(--az); }
.form-row { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; }

.btn-main {
  width: 100%; padding: 15px;
  background: linear-gradient(135deg, var(--v), var(--v2));
  color: var(--az); font-family: var(--font-h); font-weight: 800;
  font-size: 1rem; border: none; border-radius: var(--r);
  cursor: pointer; transition: all 0.2s; margin-top: 10px;
  display: flex; align-items: center; justify-content: center; gap: 8px;
  box-shadow: 0 4px 20px rgba(0,212,160,0.25);
}
.btn-main:hover { opacity: 0.92; transform: translateY(-2px); box-shadow: 0 8px 28px rgba(0,212,160,0.35); }
.btn-main:disabled { background: var(--az4); color: var(--gr); cursor: not-allowed; transform: none; box-shadow: none; }

.btn-back {
  width: 100%; padding: 13px; background: none;
  border: 1.5px solid rgba(255,255,255,0.1); color: var(--gr);
  border-radius: var(--r); font-family: var(--font-b); font-size: 0.9rem;
  cursor: pointer; transition: all 0.2s; margin-top: 10px;
  display: flex; align-items: center; justify-content: center; gap: 8px;
}
.btn-back:hover { border-color: rgba(255,255,255,0.3); color: var(--bl); }

.btn-wa-big {
  width: 100%; padding: 15px;
  background: linear-gradient(135deg, #25D366, #1aad54);
  color: #fff; font-family: var(--font-h); font-weight: 800;
  font-size: 1rem; border: none; border-radius: var(--r);
  cursor: pointer; transition: all 0.2s; margin-top: 10px;
  display: flex; align-items: center; justify-content: center; gap: 10px;
  text-decoration: none; box-shadow: 0 4px 20px rgba(37,211,102,0.25);
}
.btn-wa-big:hover { opacity: 0.92; transform: translateY(-2px); }

.step-badge {
  display: inline-flex; align-items: center;
  background: var(--v3); border: 1px solid rgba(0,212,160,0.3);
  padding: 4px 14px; border-radius: 50px;
  font-size: 0.72rem; color: var(--v); font-weight: 600;
  letter-spacing: 0.5px; margin-bottom: 12px;
}
.step-title { font-family: var(--font-h); font-size: 1.9rem; font-weight: 800; line-height: 1.15; letter-spacing: -0.5px; }
.step-sub { font-size: 0.88rem; color: var(--gr); margin-top: 7px; margin-bottom: 24px; line-height: 1.6; }

@keyframes pulse { 0%,100%{opacity:1} 50%{opacity:0.3} }
@keyframes fadeUp { from{opacity:0;transform:translateY(16px)} to{opacity:1;transform:translateY(0)} }
</style>
