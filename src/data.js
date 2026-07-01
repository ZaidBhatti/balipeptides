export const WHATSAPP_NUMBER = '971543841937'

export function waLink(message) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`
}

export const products = [
  {
    id: 'bpc157',
    tag: 'TISSUE REPAIR',
    name: 'BPC-157',
    fullName: 'Body Protection Compound-157',
    lot: 'BP-157',
    accent: '#7FB6A1',
    price: 'IDR 1,300,000',
    priceUnit: 'per 10mg vial',
    purity: '≥99% HPLC',
    form: 'Lyophilized powder',
    vial: '5mg / 10mg',
    blurb: 'The most-researched recovery peptide on the island — tendons, joints, gut lining.',
  },
  {
    id: 'retatrutide',
    tag: 'WEIGHT MANAGEMENT',
    name: 'Retatrutide',
    fullName: 'Triple GIP / GLP-1 / glucagon agonist',
    lot: 'RT-04',
    accent: '#E0A458',
    price: 'IDR 3,500,000',
    priceUnit: 'per 10mg vial',
    purity: '≥99% HPLC',
    form: 'Lyophilized powder',
    vial: '5mg / 10mg',
    blurb: 'The newest triple-receptor compound, and the most requested vial in our catalog.',
  },
  {
    id: 'semax',
    tag: 'COGNITIVE',
    name: 'Semax',
    fullName: 'Heptapeptide, ACTH(4-10) analog',
    lot: 'SX-11',
    accent: '#8FA6D6',
    price: 'IDR 1,300,000',
    priceUnit: 'per 10mg vial',
    purity: '≥99% HPLC',
    form: 'Lyophilized powder',
    vial: '5mg / 10mg',
    blurb: 'A focus-and-clarity nootropic peptide, popular with the villa co-working crowd.',
  },
  {
    id: 'selank',
    tag: 'CALM FOCUS',
    name: 'Selank',
    fullName: 'Synthetic heptapeptide, tuftsin analog',
    lot: 'SL-09',
    accent: '#B592C9',
    price: 'IDR 1,300,000',
    priceUnit: 'per 10mg vial',
    purity: '≥99% HPLC',
    form: 'Lyophilized powder',
    vial: '5mg / 10mg',
    blurb: 'Pairs with Semax for a steady, anxiolytic counterbalance — no sedation.',
  },
  {
    id: 'blend',
    tag: 'SIGNATURE BLEND',
    name: 'Bali Recovery Blend',
    fullName: 'BPC-157 + TB-500, 10mg / 10mg',
    lot: 'BLD-22',
    accent: '#C1622D',
    price: 'IDR 2,600,000',
    priceUnit: 'per 10mg + 10mg vial',
    purity: '≥99% HPLC, both compounds',
    form: 'Lyophilized powder',
    vial: '10mg + 10mg',
    blurb: 'Our house stack — dual-pathway recovery in a single co-lyophilized vial.',
    featured: true,
  },
]

export const process = [
  { step: '01', title: 'Sourced', text: 'Ordered from GMP-audited synthesis labs with existing export documentation.' },
  { step: '02', title: 'Cleared', text: 'Shipments clear Indonesian customs with full import declarations on file.' },
  { step: '03', title: 'Tested', text: 'An independent lab runs HPLC and mass spec on every lot before release.' },
  { step: '04', title: 'Delivered', text: 'Cold-chain held in Denpasar, hand-delivered island-wide same day.' },
]

export const testimonials = [
  {
    quote: 'Ordered before 2pm, had it in Canggu by 5. COA was already in my WhatsApp before the rider left.',
    name: 'J. — Canggu',
  },
  {
    quote: 'Been buying the recovery blend for three months. Consistent batches, same purity every time.',
    name: 'M. — Uluwatu',
  },
  {
    quote: 'Only supplier on the island that actually sends the lab report without me asking twice.',
    name: 'A. — Ubud',
  },
]
