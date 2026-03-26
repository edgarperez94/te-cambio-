// =====================================================
// store.js — ESTADO GLOBAL COMPARTIDO
// =====================================================
// Como no usamos Pinia/Vuex, creamos un objeto reactivo
// simple que funciona como "store" manual.
// Cualquier componente que importe este archivo
// compartirá los mismos datos reactivos.
// =====================================================

import { reactive } from 'vue'

export const store = reactive({
  // Paso actual del formulario multi-paso (1 a 5)
  paso: 1,

  // Datos del formulario — v-model los vincula en tiempo real
  form: {
    monedaOrigen:  'CLP',
    monedaDestino: 'VES',
    montoEnvio:    '',
    paisDestino:   'VE',
    nombre:        '',
    apellido:      '',
    alias:         '',
    tipoDoc:       'V',
    numeroDoc:     '',
    banco:         '',
    numeroCuenta:  '',
    email:         '',
  },
})

// Función para resetear el formulario a valores iniciales
export function resetForm() {
  Object.assign(store.form, {
    monedaOrigen:  'CLP',
    monedaDestino: 'VES',
    montoEnvio:    '',
    paisDestino:   'VE',
    nombre:        '',
    apellido:      '',
    alias:         '',
    tipoDoc:       'V',
    numeroDoc:     '',
    banco:         '',
    numeroCuenta:  '',
    email:         '',
  })
  store.paso = 1
}
