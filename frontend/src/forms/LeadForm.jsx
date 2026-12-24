import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { Icon } from '../components/Icon.jsx'
import Select from './Select.jsx'
import { validateField } from '../lib/validation.js'
import { submitLead, ApiError } from '../lib/api.js'
import { CONTACT } from '../lib/contact.js'

const EQUIPMENT = ['Dry van', 'Reefer', 'Flatbed', 'Hotshot', 'Box truck', 'Power only', 'Other']

// The two forms on the site are the same carrier lead form; only the button label and the optional message differ.
const VARIANTS = {
  home: { id: 'home', source: 'home', button: 'Request My Load List', message: false },
  contact: { id: 'contact', source: 'contact', button: 'Send My Details', message: true },
}

const EMPTY = { name: '', phone: '', mcdot: '', equipment: '', trucks: '', lanes: '', message: '', website: '' }

export default function LeadForm({ variant }) {
  const v = VARIANTS[variant]
  const [values, setValues] = useState(EMPTY)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [done, setDone] = useState(false)
  const inFlight = useRef(false) // blocks duplicate submits even before React re-renders
  const formRef = useRef(null)
  const okRef = useRef(null)
  const refs = useRef({})

  useEffect(() => { if (done) okRef.current?.focus() }, [done])

  const check = (name, value) => {
    const msg = validateField(name, value)
    setErrors((e) => ({ ...e, [name]: msg }))
    return !msg
  }
  const set = (name, value) => {
    setValues((s) => ({ ...s, [name]: value }))
    if (errors[name]) check(name, value)
  }
  const onBlur = (name) => { if (values[name] || errors[name]) check(name, values[name]) }

  const onSubmit = async (e) => {
    e.preventDefault()
    if (inFlight.current) return
    const names = ['name', 'phone', 'mcdot', 'equipment', 'trucks']
    const bad = names.filter((n) => !check(n, values[n]))
    if (bad.length) {
      setStatus(`Please fix ${bad.length} field${bad.length > 1 ? 's' : ''} and try again.`)
      refs.current[bad[0]]?.focus()
      return
    }
    setStatus('')
    inFlight.current = true
    setSubmitting(true)
    try {
      await submitLead({ ...values, source: v.source })
      setValues(EMPTY) // the details are saved; don't keep them in the (now hidden) form
      setDone(true)
    } catch (err) {
      if (err instanceof ApiError && err.fields) {
        setErrors((cur) => ({ ...cur, ...err.fields }))
        setStatus('Please check the highlighted fields and try again.')
      } else if (err instanceof ApiError && err.status === 429) {
        setStatus('Too many attempts. Please wait a few minutes or call us instead.')
      } else {
        setStatus('Something went wrong. Please call us instead.')
      }
    } finally {
      inFlight.current = false
      setSubmitting(false)
    }
  }

  const field = (name, label, { required, hint, ...props }) => {
    const id = `${v.id}-${name === 'equipment' ? 'equip' : name === 'mcdot' ? 'mc' : name === 'message' ? 'msg' : name}`
    const invalid = !!errors[name]
    return (
      <div className={'field' + (invalid ? ' invalid' : '')}>
        <label id={`${id}-label`} htmlFor={id}>
          {label} {required && <span className="req" aria-hidden="true">*</span>}
          {name === 'message' && <span className="hint">(optional)</span>}
        </label>
        {name === 'equipment' ? (
          <Select
            id={id} name={name} value={values.equipment} options={EQUIPMENT} labelId={`${id}-label`} invalid={invalid}
            onChange={(val) => set('equipment', val)} onBlur={() => onBlur('equipment')}
          />
        ) : name === 'message' ? (
          <textarea
            id={id} name={name} rows={3} value={values.message} maxLength={2000}
            onChange={(e) => set(name, e.target.value)} aria-invalid={invalid ? 'true' : 'false'} ref={(el) => (refs.current[name] = el)}
          />
        ) : (
          <input
            id={id} name={name} value={values[name]} required={required}
            onChange={(e) => set(name, e.target.value)} onBlur={() => onBlur(name)}
            aria-invalid={invalid ? 'true' : 'false'} ref={(el) => (refs.current[name] = el)} {...props}
          />
        )}
        {hint && <span className="hint">{hint}</span>}
        <p className="err" role="alert">{errors[name] || ''}</p>
      </div>
    )
  }

  return (
    // method/action matter only if the form is submitted before JavaScript has loaded: a POST keeps the visitor's
    // details out of the URL (browser history, server access logs). The API ignores that non-JSON body; nothing is stored.
    <form className={'form' + (done ? ' is-done' : '')} method="post" action="/api/leads" noValidate onSubmit={onSubmit} aria-labelledby={`${v.id}-title`} ref={formRef}>
      <h3 id={`${v.id}-title`}>Request your free load list</h3>
      <p className="muted" style={{ margin: 0, fontSize: '.95rem' }}>Tell us about your truck. A dispatcher will call you back, usually the same business day.</p>
      <div className="frow">
        {field('name', 'Full name', { required: true, type: 'text', autoComplete: 'name', maxLength: 120 })}
        {field('phone', 'Phone', { required: true, type: 'tel', inputMode: 'tel', autoComplete: 'tel', placeholder: '(555) 555-5555', maxLength: 30 })}
      </div>
      <div className="frow">
        {field('mcdot', 'MC or DOT number', { type: 'text', inputMode: 'text', placeholder: 'MC 123456', hint: 'No authority yet? Leave this blank.', maxLength: 30 })}
        {field('equipment', 'Equipment type', { required: true })}
      </div>
      <div className="frow">
        {field('trucks', 'Number of trucks', { required: true, type: 'number', min: 1, max: 500, inputMode: 'numeric' })}
        {field('lanes', 'Preferred lanes', { type: 'text', placeholder: 'e.g., TX to Southeast', maxLength: 200 })}
      </div>
      {v.message && field('message', 'Anything else we should know?', {})}
      {/* Honeypot: invisible to people, bots fill it in. The server discards those submissions. */}
      <div className="hp" aria-hidden="true">
        <label>Leave empty <input type="text" name="website" tabIndex={-1} autoComplete="off" value={values.website} onChange={(e) => set('website', e.target.value)} /></label>
      </div>
      <p className="form-status" role="status" aria-live="polite">{status}</p>
      <button className="btn" type="submit" disabled={submitting}>
        {submitting ? 'Sending…' : <>{v.button} <Icon name="arrow" /></>}
      </button>
      <p className="form__fine">By submitting, you agree to be contacted by phone or text about dispatch services. See our <Link to="/privacy">privacy policy</Link>.</p>
      <div className="form__ok" role="status" tabIndex={-1} ref={okRef}>
        <div className="tick"><Icon name="check" /></div>
        <h3>Thanks. We have your details.</h3>
        <p>A FiveWheels dispatcher will call you shortly. Need to talk now? Call <a href={CONTACT.phoneHref}><strong>{CONTACT.phoneDisplay}</strong></a>.</p>
      </div>
    </form>
  )
}
