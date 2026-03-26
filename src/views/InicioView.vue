<template>
  <div>
    <!-- ===== HERO ===== -->
    <section class="hero">
      <div class="hero-left">
        <div class="hero-pill">
          <span class="pill-dot"></span> Operaciones disponibles ahora
        </div>
        <h1 class="hero-h1">
          Envía dinero a<br>
          <span class="h1-grad">Latinoamérica</span><br>
          sin complicaciones
        </h1>
        <p class="hero-p">
          Tasas competitivas, comisión cero y transferencias directas a cuenta bancaria en Venezuela, Colombia, Perú, Brasil y más.
        </p>
        <div class="hero-actions">
          <router-link to="/enviar" class="cta-btn">
            <span>💸</span> Enviar ahora
          </router-link>
          <a href="https://wa.me/56965362012?text=Hola!%20Quiero%20información%20sobre%20tasas" target="_blank" class="wa-btn">
            <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
            WhatsApp
          </a>
        </div>
        <!-- BADGES -->
        <div class="hero-badges">
          <div class="badge">✅ Comisión $0</div>
          <div class="badge">⚡ Transferencia rápida</div>
          <div class="badge">🔒 100% seguro</div>
        </div>
      </div>

      <!-- WIDGET TASAS -->
      <div class="rates-widget">
        <div class="rw-header">
          <div class="rw-title">💱 Tasas en vivo</div>
          <div class="rw-live"><span class="rw-dot"></span>{{ hora }}</div>
        </div>
        <div v-for="r in tasas" :key="r.code" class="rw-row">
          <div class="rw-left">
            <span class="rw-flag">{{ r.flag }}</span>
            <div>
              <div class="rw-code">{{ r.code }}</div>
              <div class="rw-country">{{ r.country }}</div>
            </div>
          </div>
          <div class="rw-right">
            <div class="rw-val">{{ r.value }}</div>
            <div class="rw-per">por 1 USD</div>
          </div>
        </div>
        <router-link to="/enviar" class="rw-cta">Calcular mi envío →</router-link>
      </div>
    </section>

    <!-- ===== CÓMO FUNCIONA ===== -->
    <section class="como-section">
      <div class="como-inner">
        <h2 class="section-title">¿Cómo funciona?</h2>
        <p class="section-sub">Enviar dinero nunca fue tan simple</p>
        <div class="steps-grid">
          <div v-for="s in pasos" :key="s.n" class="step-card">
            <div class="step-num">{{ s.n }}</div>
            <div class="step-icon">{{ s.icon }}</div>
            <div class="step-name">{{ s.name }}</div>
            <div class="step-desc">{{ s.desc }}</div>
          </div>
        </div>
      </div>
    </section>

    <!-- ===== PAÍSES ===== -->
    <section class="paises-section">
      <div class="paises-inner">
        <h2 class="section-title">Enviamos a</h2>
        <div class="paises-grid">
          <div v-for="p in paises" :key="p.code" class="pais-card">
            <span class="pais-flag">{{ p.flag }}</span>
            <span class="pais-name">{{ p.name }}</span>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script>
export default {
  name: 'InicioView',
  data() {
    return {
      hora: '',
      intervalo: null,
      tasas: [
        { code:'CLP', flag:'🇨🇱', country:'Chile',     value:'940'   },
        { code:'VES', flag:'🇻🇪', country:'Venezuela', value:'36.50' },
        { code:'COP', flag:'🇨🇴', country:'Colombia',  value:'4,100' },
        { code:'BRL', flag:'🇧🇷', country:'Brasil',    value:'5.78'  },
        { code:'PEN', flag:'🇵🇪', country:'Perú',      value:'3.75'  },
        { code:'ARS', flag:'🇦🇷', country:'Argentina', value:'1,055' },
      ],
      pasos: [
        { n:'01', icon:'📱', name:'Regístrate',    desc:'Ingresa tu número de WhatsApp para identificarte en el sistema.' },
        { n:'02', icon:'💰', name:'Elige el monto', desc:'Selecciona monedas y ve la tasa de cambio en tiempo real.' },
        { n:'03', icon:'👤', name:'Datos del destinatario', desc:'Ingresa nombre, banco y número de cuenta del receptor.' },
        { n:'04', icon:'🏦', name:'Transfiere',    desc:'Deposita a nuestra cuenta. Tienes 30 minutos.' },
        { n:'05', icon:'✅', name:'¡Listo!',        desc:'Enviamos el dinero automáticamente al comprobante.' },
      ],
      paises: [
        { code:'VE', flag:'🇻🇪', name:'Venezuela' },
        { code:'CO', flag:'🇨🇴', name:'Colombia'  },
        { code:'PE', flag:'🇵🇪', name:'Perú'      },
        { code:'BR', flag:'🇧🇷', name:'Brasil'    },
        { code:'PA', flag:'🇵🇦', name:'Panamá'    },
        { code:'AR', flag:'🇦🇷', name:'Argentina' },
        { code:'CL', flag:'🇨🇱', name:'Chile'     },
        { code:'US', flag:'🇺🇸', name:'EE.UU.'    },
      ]
    }
  },
  mounted() {
    this.hora = new Date().toLocaleTimeString('es-CL')
    this.intervalo = setInterval(() => { this.hora = new Date().toLocaleTimeString('es-CL') }, 1000)
  },
  unmounted() { clearInterval(this.intervalo) }
}
</script>

<style scoped>
/* HERO */
.hero {
  min-height: calc(100vh - 64px);
  max-width: 1140px; margin: 0 auto;
  padding: 70px 32px 50px;
  display: grid; grid-template-columns: 1.1fr 0.9fr;
  gap: 70px; align-items: center;
}
@media(max-width:900px){ .hero{ grid-template-columns:1fr; padding:44px 22px; gap:40px; } }

.hero-pill {
  display: inline-flex; align-items: center; gap: 8px;
  background: var(--v3); border: 1px solid rgba(0,212,160,0.3);
  padding: 6px 16px; border-radius: 50px;
  font-size: 0.78rem; color: var(--v); font-weight: 600;
  margin-bottom: 22px; animation: fadeUp 0.6s ease;
}
.pill-dot { width:8px;height:8px;background:var(--v);border-radius:50%;animation:pulse 2s infinite; }

.hero-h1 {
  font-family: var(--font-h);
  font-size: clamp(2.2rem, 4.5vw, 3.6rem);
  font-weight: 800; line-height: 1.08;
  letter-spacing: -1.5px; margin-bottom: 18px;
  animation: fadeUp 0.6s 0.1s ease both;
}
.h1-grad {
  background: linear-gradient(135deg, var(--v), #80ffdb);
  -webkit-background-clip: text; -webkit-text-fill-color: transparent;
  background-clip: text;
}
.hero-p {
  color: var(--gr); line-height: 1.7; max-width: 460px; margin-bottom: 30px;
  font-size: 1rem; animation: fadeUp 0.6s 0.2s ease both;
}
.hero-actions { display:flex; gap:12px; flex-wrap:wrap; margin-bottom:24px; animation: fadeUp 0.6s 0.3s ease both; }
.cta-btn {
  display:inline-flex;align-items:center;gap:9px;
  background:linear-gradient(135deg,var(--v),var(--v2));
  color:var(--az);font-family:var(--font-h);font-weight:700;
  font-size:1rem;padding:14px 30px;border-radius:50px;
  text-decoration:none;transition:all 0.25s;
  box-shadow: 0 4px 20px rgba(0,212,160,0.3);
}
.cta-btn:hover { transform:translateY(-2px); box-shadow:0 8px 30px rgba(0,212,160,0.4); }
.wa-btn {
  display:inline-flex;align-items:center;gap:9px;
  background:rgba(37,211,102,0.1);border:1.5px solid rgba(37,211,102,0.35);
  color:#25D366;font-family:var(--font-b);font-weight:600;
  font-size:1rem;padding:14px 24px;border-radius:50px;
  text-decoration:none;transition:all 0.2s;
}
.wa-btn:hover { background:rgba(37,211,102,0.2); transform:translateY(-2px); }
.hero-badges { display:flex; gap:10px; flex-wrap:wrap; animation: fadeUp 0.6s 0.4s ease both; }
.badge {
  font-size:0.8rem;background:rgba(255,255,255,0.05);
  border:1px solid rgba(255,255,255,0.09);
  padding:6px 14px;border-radius:50px;color:var(--gr);
}

/* RATES WIDGET */
.rates-widget {
  background: var(--az2);
  border: 1px solid rgba(0,212,160,0.2);
  border-radius: 24px; padding: 26px;
  box-shadow: var(--sh2);
  animation: fadeUp 0.6s 0.2s ease both;
}
.rw-header { display:flex;justify-content:space-between;align-items:center;margin-bottom:20px; }
.rw-title { font-family:var(--font-h);font-weight:700;font-size:0.95rem; }
.rw-live { display:flex;align-items:center;gap:6px;font-size:0.72rem;color:var(--v); }
.rw-dot { width:7px;height:7px;background:var(--v);border-radius:50%;animation:pulse 2s infinite; }
.rw-row {
  display:flex;align-items:center;justify-content:space-between;
  padding:11px 13px;border-radius:12px;
  background:rgba(255,255,255,0.04);margin-bottom:7px;
  transition:background 0.2s;
}
.rw-row:hover { background:rgba(0,212,160,0.07); }
.rw-left { display:flex;align-items:center;gap:10px; }
.rw-flag { font-size:1.5rem; }
.rw-code { font-family:var(--font-h);font-size:0.88rem;font-weight:700; }
.rw-country { font-size:0.73rem;color:var(--gr); }
.rw-right { text-align:right; }
.rw-val { font-family:var(--font-h);font-size:1.05rem;font-weight:800;color:var(--v); }
.rw-per { font-size:0.68rem;color:var(--gr); }
.rw-cta {
  display:block;text-align:center;margin-top:18px;
  background:linear-gradient(135deg,var(--v),var(--v2));
  color:var(--az);font-family:var(--font-h);font-weight:700;
  font-size:0.88rem;padding:12px;border-radius:12px;
  text-decoration:none;transition:all 0.2s;
}
.rw-cta:hover { opacity:0.9; transform:translateY(-1px); }

/* COMO FUNCIONA */
.como-section { padding:80px 32px; background:var(--az2); border-top:1px solid rgba(255,255,255,0.05); }
.como-inner { max-width:1100px;margin:0 auto; }
.section-title { font-family:var(--font-h);font-size:2rem;font-weight:800;text-align:center;letter-spacing:-0.5px;margin-bottom:8px; }
.section-sub { text-align:center;color:var(--gr);margin-bottom:48px;font-size:0.95rem; }
.steps-grid { display:grid;grid-template-columns:repeat(5,1fr);gap:16px; }
@media(max-width:900px){ .steps-grid{ grid-template-columns:1fr 1fr; } }
@media(max-width:500px){ .steps-grid{ grid-template-columns:1fr; } }
.step-card {
  background:var(--az3);border:1px solid rgba(255,255,255,0.07);
  border-radius:18px;padding:22px 18px;text-align:center;
  transition:all 0.2s;position:relative;overflow:hidden;
}
.step-card::before {
  content:'';position:absolute;top:0;left:0;right:0;height:2px;
  background:linear-gradient(90deg,var(--v),transparent);
}
.step-card:hover { border-color:rgba(0,212,160,0.3); transform:translateY(-4px); }
.step-num { font-family:var(--font-h);font-size:0.7rem;color:var(--v);font-weight:700;letter-spacing:2px;margin-bottom:10px; }
.step-icon { font-size:1.8rem;margin-bottom:10px; }
.step-name { font-family:var(--font-h);font-weight:700;font-size:0.9rem;margin-bottom:8px; }
.step-desc { font-size:0.78rem;color:var(--gr);line-height:1.55; }

/* PAÍSES */
.paises-section { padding:70px 32px; }
.paises-inner { max-width:1100px;margin:0 auto; }
.paises-grid { display:flex;flex-wrap:wrap;gap:12px;justify-content:center;margin-top:40px; }
.pais-card {
  display:flex;align-items:center;gap:10px;
  background:var(--az2);border:1px solid rgba(255,255,255,0.08);
  padding:12px 20px;border-radius:14px;
  font-size:0.9rem;font-weight:500;transition:all 0.2s;cursor:default;
}
.pais-card:hover { border-color:rgba(0,212,160,0.35);background:var(--az3); transform:translateY(-2px); }
.pais-flag { font-size:1.4rem; }
</style>
