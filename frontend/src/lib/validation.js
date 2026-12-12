// Client-side validation (UX only). The backend validates again independently.
export function validateField(name, raw) {
  const val = (raw ?? '').toString().trim()
  switch (name) {
    case 'name':
      return val ? '' : 'Please enter your name.'
    case 'phone':
      if (!val) return 'Please enter a phone number.'
      return val.replace(/\D/g, '').length < 10 ? 'Enter a 10-digit phone number.' : ''
    case 'equipment':
      return val ? '' : 'Choose your equipment.'
    case 'trucks':
      if (!val) return 'How many trucks do you run?'
      return +val < 1 || +val > 500 ? 'Enter a number from 1 to 500.' : ''
    case 'mcdot':
      return val && !/^(MC|DOT|MC#|DOT#)?[\s#-]*\d{4,8}$/i.test(val) ? 'Use digits, like MC 123456 or DOT 1234567.' : ''
    default:
      return ''
  }
}
