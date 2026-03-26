// =====================================================
// data/constants.js — DATOS ESTÁTICOS DE LA APP
// =====================================================
// Separamos los datos fijos (bancos, monedas, tasas)
// del código de lógica. Así cualquier componente puede
// importar solo lo que necesita. Principio de modularidad.
// =====================================================

// ------- BANCOS POR PAÍS -------
// El selector de bancos usa el código del país destino
// para mostrar solo los bancos de ese país (v-for)
export const BANCOS = {
  VE: [
    'Banco de Venezuela',
    'Banco Mercantil',
    'Banesco',
    'BBVA Provincial',
    'Banco Plaza',
    'Banco Nacional de Crédito (BNC)',
    'Banco Exterior',
    'Banco Bicentenario',
    'Bancaribe',
    'Bancrecer',
    'Banco del Tesoro',
    'Sofitasa',
    'Bancamiga',
    'Banco Activo',
  ],
  CO: [
    'Bancolombia',
    'Davivienda',
    'Banco de Bogotá',
    'BBVA Colombia',
    'Banco Popular',
    'Colpatria (Scotiabank)',
    'Banco Caja Social',
    'Banco Agrario',
    'Nequi',
    'Daviplata',
    'Banco Falabella Colombia',
  ],
  PE: [
    'BCP – Banco de Crédito del Perú',
    'BBVA Perú',
    'Scotiabank Perú',
    'Interbank',
    'BanBif',
    'Pichincha Perú',
    'Banco GNB Perú',
    'Compartamos Financiera',
    'Yape',
  ],
  BR: [
    'Banco do Brasil',
    'Caixa Econômica Federal',
    'Itaú Unibanco',
    'Bradesco',
    'Santander Brasil',
    'Nubank',
    'Inter Bank',
    'BTG Pactual',
    'Pix (cualquier banco)',
  ],
  PA: [
    'Banco Nacional de Panamá',
    'Banistmo',
    'BAC Credomatic',
    'Global Bank',
    'Multibank',
    'Banco General',
    'Caja de Ahorros',
  ],
  AR: [
    'Banco Nación Argentina',
    'Banco Galicia',
    'BBVA Argentina',
    'Santander Argentina',
    'Banco Macro',
    'HSBC Argentina',
    'Banco Ciudad',
    'Mercado Pago',
    'Brubank',
  ],
  US: [
    'Bank of America',
    'Chase',
    'Wells Fargo',
    'Zelle (cualquier banco)',
  ],
}

// ------- MONEDAS -------
export const MONEDAS_ORIGEN = [
  { code: 'CLP', label: '🇨🇱 CLP – Peso Chileno' },
  { code: 'USD', label: '🇺🇸 USD – Dólar' },
  { code: 'COP', label: '🇨🇴 COP – Peso Colombiano' },
]

export const MONEDAS_DESTINO = [
  { code: 'VES', label: '🇻🇪 VES – Bolívar',    pais: 'VE' },
  { code: 'COP', label: '🇨🇴 COP – Peso Col.',  pais: 'CO' },
  { code: 'PEN', label: '🇵🇪 PEN – Sol',         pais: 'PE' },
  { code: 'BRL', label: '🇧🇷 BRL – Real',        pais: 'BR' },
  { code: 'ARS', label: '🇦🇷 ARS – Peso Arg.',   pais: 'AR' },
  { code: 'USD', label: '🇺🇸 USD – Dólar',       pais: 'US' },
]

// ------- TASAS DE CAMBIO -------
// Cuántas unidades de la moneda destino por 1 unidad origen
// En una app real esto vendría de una API (ej: exchangerate.host)
export const TASAS = {
  CLP_VES: 0.71,
  CLP_COP: 4.35,
  CLP_PEN: 0.000377,
  CLP_BRL: 0.0059,
  CLP_ARS: 1.12,
  CLP_USD: 0.00106,
  USD_VES: 36.5,
  USD_COP: 4100,
  USD_PEN: 3.75,
  USD_BRL: 5.78,
  USD_ARS: 1055,
  USD_CLP: 940,
  COP_VES: 0.0089,
  COP_CLP: 0.23,
}

// ------- PAÍSES DEL BANNER -------
export const PAISES = [
  { code: 'VE', flag: '🇻🇪', name: 'Venezuela' },
  { code: 'CO', flag: '🇨🇴', name: 'Colombia'  },
  { code: 'PE', flag: '🇵🇪', name: 'Perú'      },
  { code: 'BR', flag: '🇧🇷', name: 'Brasil'    },
  { code: 'PA', flag: '🇵🇦', name: 'Panamá'    },
  { code: 'AR', flag: '🇦🇷', name: 'Argentina' },
  { code: 'CL', flag: '🇨🇱', name: 'Chile'     },
  { code: 'US', flag: '🇺🇸', name: 'EE.UU.'    },
]

// ------- DATOS CUENTA EMPRESA -------
export const CUENTA_EMPRESA = {
  banco:    'Banco Estado Chile',
  titular:  'Te Cambio SpA',
  rut:      '76.543.210-K',
  tipo:     'Cuenta Corriente',
  numero:   '00012345678',
  email:    'pagos@tecambio.cl',
}

// ------- WHATSAPP -------
export const WA_NUMBER = '56965362012'
