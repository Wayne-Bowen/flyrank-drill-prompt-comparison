import { useState } from 'react'
import './ValidationForm.css'

const defaultSettings = {
  required: true,
  minLength: '',
  maxLength: '',
  pattern: '',
  patternMessage: '',
  emailValidation: false,
  numberMin: '',
  numberMax: '',
  trimWhitespace: true,
  customMessage: '',
}

function ValidationForm() {
  const [settings, setSettings] = useState(defaultSettings)
  const [errors, setErrors] = useState({})
  const [submitted, setSubmitted] = useState(false)

  function update(field, value) {
    setSettings((prev) => ({ ...prev, [field]: value }))
    if (submitted) {
      setErrors((prev) => ({ ...prev, [field]: '' }))
    }
  }

  function validate() {
    const e = {}
    const min = settings.minLength === '' ? null : Number(settings.minLength)
    const max = settings.maxLength === '' ? null : Number(settings.maxLength)
    const nMin = settings.numberMin === '' ? null : Number(settings.numberMin)
    const nMax = settings.numberMax === '' ? null : Number(settings.numberMax)

    if (min !== null && (isNaN(min) || min < 0)) {
      e.minLength = 'Must be a non-negative number'
    }
    if (max !== null && (isNaN(max) || max < 0)) {
      e.maxLength = 'Must be a non-negative number'
    }
    if (min !== null && max !== null && min > max) {
      e.maxLength = 'Must be greater than or equal to Min length'
    }
    if (settings.pattern) {
      try {
        new RegExp(settings.pattern)
      } catch {
        e.pattern = 'Invalid regular expression'
      }
    }
    if (nMin !== null && (isNaN(nMin))) {
      e.numberMin = 'Must be a valid number'
    }
    if (nMax !== null && (isNaN(nMax))) {
      e.numberMax = 'Must be a valid number'
    }
    if (nMin !== null && nMax !== null && nMin > nMax) {
      e.numberMax = 'Must be greater than or equal to Min value'
    }
    return e
  }

  function handleSubmit(e) {
    e.preventDefault()
    const validationErrors = validate()
    setErrors(validationErrors)
    setSubmitted(true)

    if (Object.keys(validationErrors).length === 0) {
      console.log('Validation settings saved:', settings)
    }
  }

  function handleReset() {
    setSettings(defaultSettings)
    setErrors({})
    setSubmitted(false)
  }

  return (
    <form className="validation-form" onSubmit={handleSubmit} noValidate>
      <h2>Validation Settings</h2>

      <div className="form-grid">
        <fieldset>
          <legend>String Rules</legend>

          <label className="toggle-row">
            <input
              type="checkbox"
              checked={settings.required}
              onChange={(e) => update('required', e.target.checked)}
            />
            <span>Required</span>
          </label>

          <label className="toggle-row">
            <input
              type="checkbox"
              checked={settings.trimWhitespace}
              onChange={(e) => update('trimWhitespace', e.target.checked)}
            />
            <span>Trim whitespace</span>
          </label>

          <div className="field-row">
            <label htmlFor="minLength">Min length</label>
            <input
              id="minLength"
              type="number"
              min="0"
              placeholder="No minimum"
              value={settings.minLength}
              onChange={(e) => update('minLength', e.target.value)}
              className={errors.minLength ? 'input-error' : ''}
            />
            {errors.minLength && <span className="error">{errors.minLength}</span>}
          </div>

          <div className="field-row">
            <label htmlFor="maxLength">Max length</label>
            <input
              id="maxLength"
              type="number"
              min="0"
              placeholder="No maximum"
              value={settings.maxLength}
              onChange={(e) => update('maxLength', e.target.value)}
              className={errors.maxLength ? 'input-error' : ''}
            />
            {errors.maxLength && <span className="error">{errors.maxLength}</span>}
          </div>
        </fieldset>

        <fieldset>
          <legend>Format Rules</legend>

          <label className="toggle-row">
            <input
              type="checkbox"
              checked={settings.emailValidation}
              onChange={(e) => update('emailValidation', e.target.checked)}
            />
            <span>Validate email format</span>
          </label>

          <div className="field-row">
            <label htmlFor="pattern">Pattern (regex)</label>
            <input
              id="pattern"
              type="text"
              placeholder="e.g. ^[A-Za-z]+$"
              value={settings.pattern}
              onChange={(e) => update('pattern', e.target.value)}
              className={errors.pattern ? 'input-error' : ''}
            />
            {errors.pattern && <span className="error">{errors.pattern}</span>}
          </div>

          <div className="field-row">
            <label htmlFor="patternMessage">Pattern error message</label>
            <input
              id="patternMessage"
              type="text"
              placeholder="Custom error message"
              value={settings.patternMessage}
              onChange={(e) => update('patternMessage', e.target.value)}
            />
          </div>
        </fieldset>

        <fieldset>
          <legend>Number Range</legend>

          <div className="field-row">
            <label htmlFor="numberMin">Min value</label>
            <input
              id="numberMin"
              type="number"
              placeholder="No minimum"
              value={settings.numberMin}
              onChange={(e) => update('numberMin', e.target.value)}
              className={errors.numberMin ? 'input-error' : ''}
            />
            {errors.numberMin && <span className="error">{errors.numberMin}</span>}
          </div>

          <div className="field-row">
            <label htmlFor="numberMax">Max value</label>
            <input
              id="numberMax"
              type="number"
              placeholder="No maximum"
              value={settings.numberMax}
              onChange={(e) => update('numberMax', e.target.value)}
              className={errors.numberMax ? 'input-error' : ''}
            />
            {errors.numberMax && <span className="error">{errors.numberMax}</span>}
          </div>
        </fieldset>

        <fieldset>
          <legend>Custom Error</legend>

          <div className="field-row">
            <label htmlFor="customMessage">Override error message</label>
            <input
              id="customMessage"
              type="text"
              placeholder="Leave empty for default messages"
              value={settings.customMessage}
              onChange={(e) => update('customMessage', e.target.value)}
            />
          </div>
        </fieldset>
      </div>

      <div className="form-actions">
        <button type="submit" className="btn-primary">
          Save Settings
        </button>
        <button type="button" className="btn-secondary" onClick={handleReset}>
          Reset
        </button>
      </div>

      {submitted && Object.keys(errors).length === 0 && (
        <div className="success-banner">Settings saved successfully.</div>
      )}
    </form>
  )
}

export default ValidationForm
