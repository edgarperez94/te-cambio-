<template>
  <div class="enviar-page">

    <!-- PROGRESO (pasos 0=registro + 1-5 formulario) -->
    <div class="progress-bar">
      <div v-for="n in 6" :key="n" class="prog-step"
        :class="{ done: paso >= n, active: paso === n - 1 }">
      </div>
    </div>

    <!-- AVISO NOCTURNO -->
    <div v-if="esNocturno" class="night-box">
      🌙 <span><strong>Horario nocturno</strong> — Se procesará de 9:00 AM a 9:00 PM</span>
    </div>

    <!-- ======================================================
         PASO 0: REGISTRO CON NÚMERO DE WHATSAPP
         ====================================================== -->
    <div v-if="paso === 0" class="anim-in">
      <div class="step-badge">Paso previo</div>
      <h2 class="step-title">Ingresa tu<br>WhatsApp</h2>
      <p class="step-sub">Usaremos tu número para enviarte la confirmación automáticamente al finalizar.</p>

      <div class="form-card reg-card">
        <div class="reg-icon">📱</div>
        <div class="form-group">
          <label class="form-label">País</label>
          <select class="form-select" v-model="cliente.prefijo">
            <option value="+56">🇨🇱 Chile (+56)</option>
            <option value="+58">🇻🇪 Venezuela (+58)</option>
            <option value="+57">🇨🇴 Colombia (+57)</option>
            <option value="+51">🇵🇪 Perú (+51)</option>
            <option value="+55">🇧🇷 Brasil (+55)</option>
            <option value="+54">🇦🇷 Argentina (+54)</option>
            <option value="+1">🇺🇸 EE.UU. (+1)</option>
          </select>
        </div>
        <div class="form-group">
          <label class="form-label">Número de teléfono *</label>
          <div class="tel-wrap" :class="{ focus: focusTel }">
            <span class="tel-prefix">{{ cliente.prefijo }}</span>
            <input
              type="tel" class="tel-input"
              v-model="cliente.numero"
              placeholder="9 1234 5678"
              @focus="focusTel=true" @blur="focusTel=false"
              @keyup.enter="registrar"
              maxlength="15"
            />
          </div>
        </div>
        <div class="form-group">
          <label class="form-label">Nombre (opcional)</label>
          <input type="text" class="form-input" v-model.trim="cliente.nombre" placeholder="¿Cómo te llamamos?" />
        </div>
        <div class="reg-disclaimer">
          <span>🔒</span>
          Tu número solo se usa para enviarte la confirmación de la operación. No hacemos spam.
        </div>
      </div>

      <button class="btn-main" @click="registrar" :disabled="!telefonoValido">
        Continuar con WhatsApp →
      </button>
    </div>

    <!-- ======================================================
         PASO 1: MONTO
         ====================================================== -->
    <div v-if="paso === 1" class="anim-in">
      <div class="cliente-chip" v-if="cliente.nombre">
        👤 Hola, <strong>{{ cliente.nombre }}</strong>
      </div>
      <div class="step-badge">Paso 1 de 5</div>
      <h2 class="step-title">¿Cuánto quieres<br>enviar?</h2>
      <p class="step-sub">La conversión se actualiza en tiempo real.</p>

      <div class="form-card">
        <div class="cur-label">Tú envías</div>
        <div class="cur-wrap" :class="{ 'cur-focus': focusEnvio }">
          <select class="cur-sel" v-model="form.monedaOrigen" @change="onMonedaChange">
            <option value="CLP">🇨🇱 CLP</option>
            <option value="USD">🇺🇸 USD</option>
            <option value="COP">🇨🇴 COP</option>
          </select>
          <input
            type="number" class="cur-input"
            v-model.number="form.montoEnvio"
            placeholder="0" min="1"
            @focus="focusEnvio=true" @blur="focusEnvio=false"
            @keyup.enter="paso++"
          />
        </div>

        <div class="cur-arrow-wrap">
          <div class="cur-arrow-line"></div>
          <div class="cur-arrow-icon">⇅</div>
          <div class="cur-arrow-line"></div>
        </div>

        <div class="cur-label">Destinatario recibe</div>
        <div class="cur-wrap recibe-wrap">
          <select class="cur-sel" v-model="form.monedaDestino" @change="onMonedaChange">
            <option value="VES">🇻🇪 VES</option>
            <option value="COP">🇨🇴 COP</option>
            <option value="PEN">🇵🇪 PEN</option>
            <option value="BRL">🇧🇷 BRL</option>
            <option value="ARS">🇦🇷 ARS</option>
            <option value="USD">🇺🇸 USD</option>
          </select>
          <input type="text" class="cur-input recibe-input" :value="montoRecibidoFmt" readonly placeholder="0" />
        </div>

        <div class="tasa-pills">
          <div class="tasa-pill">
            <span class="tp-label">Tasa</span>
            <span class="tp-val">1 {{ form.monedaOrigen }} = {{ tasaActual }} {{ form.monedaDestino }}</span>
          </div>
          <div class="tasa-pill usd-pill" v-show="form.montoEnvio > 0">
            <span class="tp-label">Equiv. USD</span>
            <span class="tp-val">≈ ${{ montoUSD }}</span>
          </div>
          <div class="tasa-pill com-pill">
            <span class="tp-label">Comisión</span>
            <span class="tp-val verde">$0</span>
          </div>
        </div>
      </div>

      <button class="btn-main" @click="paso++" :disabled="!form.montoEnvio || form.montoEnvio <= 0">
        Continuar →
      </button>
    </div>

    <!-- ======================================================
         PASO 2: MÉTODO
         ====================================================== -->
    <div v-if="paso === 2" class="anim-in">
      <div class="step-badge">Paso 2 de 5</div>
      <h2 class="step-title">Método de<br>entrega</h2>
      <p class="step-sub">Elige cómo recibirá el dinero el destinatario.</p>

      <div class="form-card">
        <div class="method-opt selected">
          <div class="method-check">✓</div>
          <div class="method-icon-wrap">🏦</div>
          <div class="method-info">
            <div class="method-name">Transferencia bancaria</div>
            <div class="method-desc">Depósito directo a cuenta · Sin intermediarios</div>
          </div>
          <span class="method-badge">Rápido</span>
        </div>
      </div>

      <button class="btn-back" @click="paso--">← Volver</button>
      <button class="btn-main" @click="paso++">Continuar →</button>
    </div>

    <!-- ======================================================
         PASO 3: DESTINATARIO
         ====================================================== -->
    <div v-if="paso === 3" class="anim-in">
      <div class="step-badge">Paso 3 de 5</div>
      <h2 class="step-title">¿A quién<br>envías?</h2>
      <p class="step-sub">Datos del destinatario en {{ paisNombre }}.</p>

      <div class="form-card">
        <div class="sec-label">Datos personales</div>
        <div class="form-row">
          <div class="form-group">
            <label class="form-label">Nombres *</label>
            <input type="text" class="form-input" v-model.trim="form.nombre" placeholder="María Elena" />
          </div>
          <div class="form-group">
            <label class="form-label">Apellidos *</label>
            <input type="text" class="form-input" v-model.trim="form.apellido" placeholder="García" />
          </div>
        </div>
        <div class="form-group">
          <label class="form-label">Alias (opcional)</label>
          <input type="text" class="form-input" v-model.trim="form.alias" placeholder="Mamá, Hermano..." />
        </div>
        <div class="form-group">
          <label class="form-label">Tipo de documento *</label>
          <div class="doc-btns">
            <button v-for="t in tiposDoc" :key="t.c"
              class="doc-btn" :class="{ active: form.tipoDoc === t.c }"
              @click="form.tipoDoc = t.c" :title="t.l">
              {{ t.c }}
            </button>
          </div>
        </div>
        <div class="form-group" style="margin-bottom:0">
          <label class="form-label">Número de documento *</label>
          <input type="text" class="form-input" v-model="form.numeroDoc" placeholder="12345678" />
        </div>
      </div>

      <div class="form-card">
        <div class="sec-label">Datos bancarios</div>
        <div class="form-group">
          <label class="form-label">Banco *</label>
          <select class="form-select" v-model="form.banco">
            <option value="">— Seleccionar banco —</option>
            <option v-for="b in bancosDisponibles" :key="b" :value="b">{{ b }}</option>
          </select>
        </div>
        <div class="form-group">
          <label class="form-label">Número de cuenta *</label>
          <input type="text" class="form-input" v-model="form.numeroCuenta" placeholder="Solo números, sin espacios" />
          <p class="input-hint">Sin espacios ni guiones</p>
        </div>
        <div class="form-group" style="margin-bottom:0">
          <label class="form-label">Email del destinatario (opcional)</label>
          <input type="email" class="form-input" v-model="form.email" placeholder="correo@ejemplo.com" />
        </div>
      </div>

      <button class="btn-back" @click="paso--">← Volver</button>
      <button class="btn-main" @click="paso++" :disabled="!destinatarioValido">Continuar →</button>
    </div>

    <!-- ======================================================
         PASO 4: CONFIRMACIÓN
         ====================================================== -->
    <div v-if="paso === 4" class="anim-in">
      <div class="step-badge">Paso 4 de 5</div>
      <h2 class="step-title">Confirma tu<br>envío</h2>
      <p class="step-sub">Revisa cada dato antes de proceder.</p>

      <div class="confirm-card">
        <div class="confirm-top">
          <div class="confirm-monto">{{ fmtNum(form.montoEnvio) }}</div>
          <div class="confirm-moneda">{{ form.monedaOrigen }}</div>
          <div class="confirm-lbl">Total a transferir</div>
        </div>
        <div class="confirm-body">
          <div v-for="f in filasSummary" :key="f.k" class="conf-row">
            <span class="conf-k">{{ f.l }}</span>
            <span class="conf-v" :class="f.cls">{{ f.v }}</span>
          </div>
        </div>
      </div>

      <div class="aviso-cuenta">
        ⚠️ Solo transferencias desde cuentas <strong>personales a tu nombre</strong>. Cuentas de terceros o empresa serán canceladas.
      </div>

      <button class="btn-back" @click="paso--">← Volver</button>
      <button class="btn-main" @click="confirmar">✓ Confirmar y proceder</button>
    </div>

    <!-- ======================================================
         PASO 5: PAGO + CRONÓMETRO + WHATSAPP AUTO
         ====================================================== -->
    <div v-if="paso === 5" class="anim-in">
      <div class="success-header">
        <div class="success-icon">✅</div>
        <div class="step-badge" style="margin:0">Orden confirmada</div>
        <h2 class="step-title" style="margin-top:8px">Realiza la<br>transferencia</h2>
        <p class="step-sub">Deposita el monto exacto a nuestra cuenta. Tienes 30 minutos.</p>
      </div>

      <!-- CRONÓMETRO -->
      <div class="timer-box" :class="{ urgent: timerUrgente }">
        <div class="timer-top">
          <span class="timer-lbl">⏱ Tiempo restante</span>
          <span class="timer-pct" :style="{ color: timerUrgente ? 'var(--ro)' : 'var(--ac)' }">
            {{ Math.floor(timerSegundos / 18) }}%
          </span>
        </div>
        <div class="timer-num" :style="{ color: timerUrgente ? 'var(--ro)' : 'var(--ac)' }">
          {{ timerDisplay }}
        </div>
        <div class="timer-bar-wrap">
          <div class="timer-bar" :style="{ width: (timerSegundos/1800*100) + '%', background: timerUrgente ? 'var(--ro)' : 'var(--v)' }"></div>
        </div>
        <div class="timer-sub" v-if="timerUrgente">⚠️ ¡Tiempo casi agotado! Apresúrate.</div>
      </div>

      <!-- DATOS CUENTA EMPRESA -->
      <div class="form-card">
        <div class="pago-titulo">🏦 Transfiere a esta cuenta</div>
        <div v-for="d in datosCuenta" :key="d.key" class="dato-row" :class="{ 'dato-hl': d.hl }">
          <div class="dato-info">
            <div class="dato-k">{{ d.label }}</div>
            <div class="dato-v" :style="d.hl ? { color:'var(--v)', fontSize:'1.15rem', fontWeight:'800' } : {}">
              {{ d.valor }}
            </div>
          </div>
          <button v-if="d.copiable" class="btn-copy" :class="{ copied: copiado[d.key] }" @click="copiar(d.key, d.raw || d.valor)">
            <span v-if="!copiado[d.key]">📋</span>
            <span v-else>✓</span>
          </button>
        </div>
      </div>

      <!-- WHATSAPP AUTO -->
      <div class="wa-confirm-box">
        <div class="wa-confirm-icon">💬</div>
        <div>
          <div class="wa-confirm-title">Envío automático confirmado</div>
          <div class="wa-confirm-sub">Tu orden ya fue enviada a nuestro equipo en <strong>+56965362012</strong>. Ahora transfiere y envía tu comprobante.</div>
        </div>
      </div>

      <!-- Botón comprobante → va al número del CLIENTE para que nos envíe el comprobante -->
      <a :href="waLinkCliente" target="_blank" class="btn-wa-big" @click="waEnviado = true">
        <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
        </svg>
        {{ waEnviado ? '✓ Reenviar comprobante' : 'Enviar comprobante por WhatsApp' }}
      </a>

      <a :href="waLinkEmpresa" target="_blank" class="btn-back" style="margin-top:10px;text-decoration:none;display:flex;align-items:center;justify-content:center;gap:8px">
        📞 Contactar soporte Te Cambio
      </a>

      <button class="btn-back" style="margin-top:10px" @click="reiniciar">↺ Hacer otro envío</button>
    </div>

  </div>
</template>

<script>
const BANCOS = {
  VE:['Banco de Venezuela','Banesco','Mercantil','BBVA Provincial','Banco Plaza','BNC','Banco Exterior','Bicentenario','Bancaribe','Bancrecer','Sofitasa','Bancamiga'],
  CO:['Bancolombia','Davivienda','Banco de Bogotá','BBVA Colombia','Banco Popular','Nequi','Daviplata','Banco Caja Social'],
  PE:['BCP – Banco de Crédito','BBVA Perú','Scotiabank Perú','Interbank','BanBif','Pichincha Perú','Yape'],
  BR:['Banco do Brasil','Caixa Econômica Federal','Itaú','Bradesco','Santander Brasil','Nubank','Pix'],
  AR:['Banco Nación','Banco Galicia','BBVA Argentina','Santander Argentina','Banco Macro','Mercado Pago'],
  PA:['Banco Nacional de Panamá','Banistmo','BAC Credomatic','Global Bank','Multibank'],
  US:['Bank of America','Chase','Wells Fargo','Zelle'],
}
const TASAS = {
  CLP_VES:0.71, CLP_COP:4.35, CLP_PEN:0.000377, CLP_BRL:0.0059, CLP_ARS:1.12, CLP_USD:0.00106,
  USD_VES:36.5, USD_COP:4100, USD_PEN:3.75, USD_BRL:5.78, USD_ARS:1055, USD_CLP:940,
  COP_VES:0.0089, COP_CLP:0.23, COP_USD:0.00024,
}
const PAIS_NOMBRE = { VE:'Venezuela', CO:'Colombia', PE:'Perú', BR:'Brasil', AR:'Argentina', PA:'Panamá', US:'EE.UU.' }

export default {
  name: 'EnviarView',
  data() {
    return {
      paso: 0,
      focusTel: false,
      focusEnvio: false,
      timerSegundos: 1800,
      timerIntervalo: null,
      copiado: {},
      waEnviado: false,
      cliente: { prefijo: '+56', numero: '', nombre: '' },
      tiposDoc: [{ c:'V', l:'Venezolano' },{ c:'E', l:'Extranjero' },{ c:'J', l:'Jurídico' },{ c:'P', l:'Pasaporte' }],
      form: {
        monedaOrigen:'CLP', monedaDestino:'VES', montoEnvio:'', paisDestino:'VE',
        nombre:'', apellido:'', alias:'', tipoDoc:'V', numeroDoc:'',
        banco:'', numeroCuenta:'', email:'',
      }
    }
  },
  computed: {
    esNocturno() { const h = new Date().getHours(); return h < 9 || h >= 21 },

    // Teléfono válido: al menos 7 dígitos
    telefonoValido() { return this.cliente.numero.replace(/\D/g,'').length >= 7 },

    // Número completo limpio para WhatsApp
    telCompleto() {
      return (this.cliente.prefijo + this.cliente.numero).replace(/[\s\-+]/g,'')
    },

    tasaActual() { return TASAS[`${this.form.monedaOrigen}_${this.form.monedaDestino}`] || 1 },
    montoRecibido() { return this.form.montoEnvio ? this.form.montoEnvio * this.tasaActual : 0 },
    montoRecibidoFmt() {
      if (!this.montoRecibido) return '0'
      return this.montoRecibido.toLocaleString('es-CL',{minimumFractionDigits:2,maximumFractionDigits:2})
    },
    montoUSD() {
      if (!this.form.montoEnvio) return '0.00'
      const kd=`${this.form.monedaOrigen}_USD`, ki=`USD_${this.form.monedaOrigen}`
      const t = TASAS[kd] || (1/(TASAS[ki]||1))
      return (this.form.montoEnvio * t).toFixed(2)
    },
    bancosDisponibles() { return BANCOS[this.form.paisDestino] || BANCOS.VE },
    destinatarioValido() { return this.form.nombre && this.form.apellido && this.form.banco && this.form.numeroCuenta },
    paisNombre() { return PAIS_NOMBRE[this.form.paisDestino] || 'destino' },

    timerDisplay() {
      return `${String(Math.floor(this.timerSegundos/60)).padStart(2,'0')}:${String(this.timerSegundos%60).padStart(2,'0')}`
    },
    timerUrgente() { return this.timerSegundos < 300 },

    filasSummary() {
      return [
        { k:'dest',   l:'Destinatario', v: this.form.alias || `${this.form.nombre} ${this.form.apellido}`, cls:'' },
        { k:'method', l:'Método',       v:'Transferencia bancaria',    cls:'' },
        { k:'banco',  l:'Banco destino',v: this.form.banco,            cls:'' },
        { k:'cuenta', l:'N° cuenta',    v: this.form.numeroCuenta,     cls:'' },
        { k:'tasa',   l:'Tasa aplicada',v:`1 ${this.form.monedaOrigen} = ${this.tasaActual} ${this.form.monedaDestino}`, cls:'' },
        { k:'com',    l:'Comisión',     v:'$0 CLP',                    cls:'verde' },
        { k:'recibe', l:'Destinatario recibe', v:`${this.montoRecibidoFmt} ${this.form.monedaDestino}`, cls:'verde' },
        { k:'usd',    l:'Equivalente USD',     v:`≈ $${this.montoUSD} USD`, cls:'' },
      ]
    },

    datosCuenta() {
      return [
        { key:'banco',   label:'Banco',           valor:'Banco Estado Chile', copiable:true,  hl:false },
        { key:'titular', label:'Titular',          valor:'Te Cambio SpA',     copiable:true,  hl:false },
        { key:'rut',     label:'RUT',              valor:'76.543.210-K',      copiable:true,  hl:false },
        { key:'tipo',    label:'Tipo de cuenta',   valor:'Cuenta Corriente',  copiable:false, hl:false },
        { key:'numero',  label:'N° de cuenta',     valor:'00012345678',       copiable:true,  hl:false },
        { key:'correo',  label:'Email',            valor:'pagos@tecambio.cl', copiable:true,  hl:false },
        { key:'monto',   label:'⚠️ Monto EXACTO',
          valor:`${this.fmtNum(this.form.montoEnvio)} ${this.form.monedaOrigen}`,
          raw: String(this.form.montoEnvio),
          copiable:true, hl:true },
      ]
    },

    // ─── WhatsApp a la EMPRESA +56965362012 ──────────────────────────────────
    // Este mensaje llega al operador cuando el cliente confirma la operación.
    // Contiene TODOS los datos: cliente, destinatario, montos y cuenta.
    waLinkEmpresa() {
      const dest     = this.form.alias || `${this.form.nombre} ${this.form.apellido}`
      const clienteNombre = this.cliente.nombre || 'Sin nombre'
      const clienteTel    = `${this.cliente.prefijo}${this.cliente.numero}`
      const msg = encodeURIComponent(
        `🚨 *NUEVA ORDEN DE ENVÍO — Te Cambio* 🚨\n\n` +

        `👤 *DATOS DEL CLIENTE*\n` +
        `• Nombre: ${clienteNombre}\n` +
        `• WhatsApp: ${clienteTel}\n\n` +

        `💸 *OPERACIÓN*\n` +
        `• Envía: ${this.fmtNum(this.form.montoEnvio)} ${this.form.monedaOrigen}\n` +
        `• Recibe: ${this.montoRecibidoFmt} ${this.form.monedaDestino}\n` +
        `• Tasa: 1 ${this.form.monedaOrigen} = ${this.tasaActual} ${this.form.monedaDestino}\n` +
        `• Equiv. USD: ≈ $${this.montoUSD} USD\n` +
        `• Comisión: $0\n\n` +

        `👥 *DESTINATARIO*\n` +
        `• Nombre: ${this.form.nombre} ${this.form.apellido}` +
          (this.form.alias ? ` (${this.form.alias})` : '') + `\n` +
        `• Doc: ${this.form.tipoDoc}-${this.form.numeroDoc}\n` +
        `• Banco: ${this.form.banco}\n` +
        `• N° Cuenta: ${this.form.numeroCuenta}\n` +
          (this.form.email ? `• Email: ${this.form.email}\n` : ``) + `\n` +

        `✅ *El cliente debe transferir:*\n` +
        `${this.fmtNum(this.form.montoEnvio)} ${this.form.monedaOrigen} a Banco Estado Chile\n` +
        `Titular: Te Cambio SpA · RUT: 76.543.210-K · Cta: 00012345678\n\n` +

        `_Orden generada automáticamente desde tecambio.cl_`
      )
      return `https://wa.me/56965362012?text=${msg}`
    },

    // ─── WhatsApp de respaldo al CLIENTE ─────────────────────────────────────
    // Solo se usa en el botón "Enviar comprobante" del paso 5.
    waLinkCliente() {
      const dest = this.form.alias || `${this.form.nombre} ${this.form.apellido}`
      const msg = encodeURIComponent(
        `📋 *Comprobante de envío — Te Cambio*\n\n` +
        `Hola${this.cliente.nombre ? ' ' + this.cliente.nombre : ''}!\n` +
        `Aquí están los datos de tu operación:\n\n` +
        `💰 Enviaste: ${this.fmtNum(this.form.montoEnvio)} ${this.form.monedaOrigen}\n` +
        `🌍 Recibirán: ${this.montoRecibidoFmt} ${this.form.monedaDestino}\n` +
        `👤 Destinatario: ${dest}\n` +
        `🏦 Banco: ${this.form.banco}\n\n` +
        `Adjunta tu comprobante de transferencia a este mensaje.`
      )
      return `https://wa.me/${this.telCompleto}?text=${msg}`
    }
  },
  methods: {
    registrar() {
      if (!this.telefonoValido) return
      this.paso = 1
      window.scrollTo({ top: 0, behavior: 'smooth' })
    },
    onMonedaChange() {
      const m = { VES:'VE', COP:'CO', PEN:'PE', BRL:'BR', ARS:'AR', USD:'US' }
      this.form.paisDestino = m[this.form.monedaDestino] || 'VE'
      this.form.banco = ''
    },
    confirmar() {
      this.paso = 5
      this.timerSegundos = 1800
      clearInterval(this.timerIntervalo)
      this.timerIntervalo = setInterval(() => {
        if (this.timerSegundos > 0) this.timerSegundos--
        else clearInterval(this.timerIntervalo)
      }, 1000)
      window.scrollTo({ top: 0, behavior: 'smooth' })
      // Al confirmar, se abre WhatsApp de la EMPRESA con la alerta de nueva orden
      setTimeout(() => {
        window.open(this.waLinkEmpresa, '_blank')
      }, 1200)
    },
    copiar(key, valor) {
      navigator.clipboard.writeText(valor).catch(() => {})
      this.copiado = { ...this.copiado, [key]: true }
      setTimeout(() => { this.copiado = { ...this.copiado, [key]: false } }, 2000)
    },
    fmtNum(n) { return n ? Number(n).toLocaleString('es-CL') : '0' },
    reiniciar() {
      clearInterval(this.timerIntervalo)
      this.paso = 0
      this.waEnviado = false
      this.form = { monedaOrigen:'CLP', monedaDestino:'VES', montoEnvio:'', paisDestino:'VE', nombre:'', apellido:'', alias:'', tipoDoc:'V', numeroDoc:'', banco:'', numeroCuenta:'', email:'' }
      this.$router.push('/')
    }
  },
  unmounted() { clearInterval(this.timerIntervalo) }
}
</script>

<style scoped>
.enviar-page { min-height:calc(100vh - 64px); padding:36px 24px; max-width:540px; margin:0 auto; }
@media(max-width:480px){ .enviar-page{ padding:24px 16px; } }

.anim-in { animation: fadeUp 0.35s ease both; }

/* PROGRESO */
.progress-bar { display:flex; gap:5px; margin-bottom:28px; }
.prog-step { height:3px; flex:1; border-radius:2px; background:rgba(255,255,255,0.08); transition:background 0.4s; }
.prog-step.done { background:var(--v); }
.prog-step.active { background:var(--v); opacity:0.5; }

/* NOCHE */
.night-box { background:rgba(255,209,102,0.08); border:1px solid rgba(255,209,102,0.2); border-radius:12px; padding:12px 16px; display:flex; gap:10px; align-items:center; margin-bottom:18px; font-size:0.84rem; line-height:1.5; }
.night-box strong { color:var(--ac); }

/* REGISTRO */
.reg-card { text-align:center; }
.reg-icon { font-size:3rem; margin-bottom:16px; }
.tel-wrap {
  display:flex; align-items:center;
  background:rgba(255,255,255,0.05); border:1.5px solid rgba(255,255,255,0.1);
  border-radius:var(--r); overflow:hidden; transition:border-color 0.2s, box-shadow 0.2s;
}
.tel-wrap.focus { border-color:var(--v); box-shadow:0 0 0 3px rgba(0,212,160,0.1); }
.tel-prefix { padding:13px 14px; color:var(--v); font-weight:700; font-size:0.9rem; border-right:1px solid rgba(255,255,255,0.08); background:rgba(0,212,160,0.08); white-space:nowrap; }
.tel-input { flex:1; background:transparent; border:none; outline:none; color:var(--bl); font-family:var(--font-b); font-size:1.05rem; font-weight:600; padding:13px 14px; }
.tel-input::placeholder { color:rgba(255,255,255,0.2); font-weight:400; }
.reg-disclaimer { background:rgba(255,255,255,0.04); border-radius:10px; padding:12px 14px; font-size:0.78rem; color:var(--gr); line-height:1.5; display:flex; gap:8px; align-items:flex-start; text-align:left; }

.cliente-chip { display:inline-flex; align-items:center; gap:6px; background:var(--v3); border:1px solid rgba(0,212,160,0.25); padding:5px 14px; border-radius:50px; font-size:0.8rem; color:var(--v); margin-bottom:14px; }

/* MONEDA */
.cur-label { font-size:0.72rem; color:var(--gr); text-transform:uppercase; letter-spacing:1px; margin-bottom:7px; font-weight:600; }
.cur-wrap { display:flex; align-items:center; background:rgba(255,255,255,0.05); border:1.5px solid rgba(255,255,255,0.1); border-radius:var(--r); overflow:hidden; transition:border-color 0.2s; margin-bottom:14px; }
.cur-wrap.cur-focus { border-color:var(--v); box-shadow:0 0 0 3px rgba(0,212,160,0.1); }
.recibe-wrap { border-color:rgba(0,212,160,0.25); background:rgba(0,212,160,0.04); }
.cur-sel { background:rgba(0,212,160,0.08); border:none; outline:none; color:var(--bl); font-family:var(--font-b); font-size:0.9rem; font-weight:700; padding:15px 12px; cursor:pointer; min-width:100px; border-right:1px solid rgba(255,255,255,0.07); }
.cur-sel option { background:var(--az); }
.cur-input { flex:1; background:transparent; border:none; outline:none; color:var(--bl); font-family:var(--font-h); font-size:1.5rem; font-weight:700; padding:15px; text-align:right; }
.cur-input::placeholder { color:rgba(255,255,255,0.15); }
.cur-input::-webkit-inner-spin-button,.cur-input::-webkit-outer-spin-button { -webkit-appearance:none; }
.recibe-input { color:var(--v); }
.cur-arrow-wrap { display:flex; align-items:center; gap:10px; margin:4px 0 4px; }
.cur-arrow-line { flex:1; height:1px; background:rgba(255,255,255,0.08); }
.cur-arrow-icon { color:var(--v); font-size:1.2rem; font-weight:700; }
.tasa-pills { display:flex; gap:8px; flex-wrap:wrap; margin-top:4px; }
.tasa-pill { flex:1; min-width:0; background:rgba(255,255,255,0.04); border:1px solid rgba(255,255,255,0.07); border-radius:10px; padding:8px 12px; }
.tp-label { font-size:0.68rem; color:var(--gr); text-transform:uppercase; letter-spacing:0.8px; display:block; margin-bottom:2px; }
.tp-val { font-size:0.82rem; font-weight:700; color:var(--bl); }
.tp-val.verde { color:var(--v); }
.usd-pill .tp-val { color:var(--gr); font-weight:500; font-size:0.78rem; }

/* MÉTODO */
.method-opt { display:flex; align-items:center; gap:14px; padding:18px; border-radius:16px; border:2px solid var(--v); background:rgba(0,212,160,0.07); position:relative; }
.method-check { width:26px;height:26px;border-radius:50%;background:var(--v);color:var(--az);display:flex;align-items:center;justify-content:center;font-weight:800;font-size:0.85rem;flex-shrink:0; }
.method-icon-wrap { font-size:1.5rem; }
.method-name { font-weight:700; font-size:0.95rem; }
.method-desc { font-size:0.78rem; color:var(--gr); margin-top:2px; }
.method-badge { margin-left:auto; background:linear-gradient(135deg,var(--v),var(--v2)); color:var(--az); font-size:0.7rem; font-weight:700; padding:4px 10px; border-radius:50px; flex-shrink:0; }

/* DESTINATARIO */
.sec-label { font-size:0.72rem; color:var(--gr); text-transform:uppercase; letter-spacing:1.5px; font-weight:700; margin-bottom:16px; }
.doc-btns { display:flex; gap:8px; flex-wrap:wrap; }
.doc-btn { padding:9px 18px; border-radius:10px; background:rgba(255,255,255,0.05); border:1.5px solid rgba(255,255,255,0.1); color:var(--gr); font-weight:700; font-size:0.9rem; cursor:pointer; transition:all 0.2s; }
.doc-btn:hover { border-color:rgba(255,255,255,0.25); color:var(--bl); }
.doc-btn.active { background:rgba(0,212,160,0.12); border-color:var(--v); color:var(--v); }
.input-hint { font-size:0.73rem; color:var(--gr); margin-top:5px; }

/* CONFIRMACIÓN */
.confirm-card { background:var(--az2); border:1px solid rgba(0,212,160,0.2); border-radius:20px; overflow:hidden; margin-bottom:14px; box-shadow:var(--sh2); }
.confirm-top { background:linear-gradient(135deg, #00D4A0, #007a5c); padding:28px 24px; text-align:center; }
.confirm-monto { font-family:var(--font-h); font-size:2.6rem; font-weight:800; color:var(--az); line-height:1; }
.confirm-moneda { font-size:1rem; font-weight:700; color:rgba(8,15,30,0.7); margin-top:2px; }
.confirm-lbl { font-size:0.8rem; color:rgba(8,15,30,0.6); margin-top:4px; }
.confirm-body { padding:4px 0; }
.conf-row { display:flex; justify-content:space-between; align-items:center; padding:12px 20px; border-bottom:1px solid rgba(255,255,255,0.05); font-size:0.87rem; gap:12px; }
.conf-row:last-child { border-bottom:none; }
.conf-k { color:var(--gr); flex-shrink:0; }
.conf-v { font-weight:600; text-align:right; word-break:break-all; }
.conf-v.verde { color:var(--v); }
.aviso-cuenta { font-size:0.8rem; color:var(--gr); background:rgba(255,82,119,0.07); border:1px solid rgba(255,82,119,0.15); border-radius:12px; padding:13px 16px; margin-bottom:4px; line-height:1.55; }
.aviso-cuenta strong { color:#ff8fa3; }

/* PAGO */
.success-header { text-align:center; margin-bottom:24px; }
.success-icon { font-size:3rem; margin-bottom:12px; }

.timer-box { background:rgba(255,209,102,0.07); border:1px solid rgba(255,209,102,0.2); border-radius:16px; padding:20px; margin-bottom:14px; transition:all 0.3s; }
.timer-box.urgent { background:rgba(255,82,119,0.07); border-color:rgba(255,82,119,0.25); }
.timer-top { display:flex; justify-content:space-between; align-items:center; margin-bottom:6px; }
.timer-lbl { font-size:0.75rem; color:var(--gr); text-transform:uppercase; letter-spacing:1px; }
.timer-pct { font-size:0.75rem; font-weight:700; }
.timer-num { font-family:var(--font-h); font-size:2.8rem; font-weight:800; letter-spacing:4px; text-align:center; transition:color 0.5s; margin:6px 0; }
.timer-bar-wrap { height:4px; background:rgba(255,255,255,0.1); border-radius:2px; overflow:hidden; margin-top:8px; }
.timer-bar { height:100%; border-radius:2px; transition:width 1s linear, background 0.5s; }
.timer-sub { font-size:0.8rem; color:var(--ro); text-align:center; margin-top:8px; font-weight:600; }

.pago-titulo { font-family:var(--font-h); font-size:0.95rem; font-weight:700; color:var(--v); margin-bottom:16px; }
.dato-row { display:flex; justify-content:space-between; align-items:center; padding:11px 0; border-bottom:1px solid rgba(255,255,255,0.05); gap:10px; }
.dato-row:last-child { border-bottom:none; }
.dato-row.dato-hl { background:rgba(0,212,160,0.07); border:1px solid rgba(0,212,160,0.2); border-radius:12px; padding:14px; margin-top:10px; }
.dato-info { flex:1; min-width:0; }
.dato-k { font-size:0.73rem; color:var(--gr); margin-bottom:2px; }
.dato-v { font-size:0.9rem; font-weight:600; word-break:break-all; }
.btn-copy { background:none; border:1px solid rgba(0,212,160,0.3); color:var(--v); padding:6px 12px; border-radius:8px; font-size:0.75rem; cursor:pointer; transition:all 0.2s; flex-shrink:0; }
.btn-copy:hover { background:rgba(0,212,160,0.1); }
.btn-copy.copied { border-color:var(--ac); color:var(--ac); }

.wa-confirm-box { display:flex; align-items:center; gap:14px; background:rgba(37,211,102,0.07); border:1px solid rgba(37,211,102,0.2); border-radius:14px; padding:16px; margin-bottom:4px; }
.wa-confirm-icon { font-size:2rem; flex-shrink:0; }
.wa-confirm-title { font-weight:700; font-size:0.9rem; margin-bottom:4px; }
.wa-confirm-sub { font-size:0.78rem; color:var(--gr); line-height:1.5; }
.wa-confirm-sub strong { color:#25D366; }
</style>
