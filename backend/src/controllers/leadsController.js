import { isHoneypotTripped, validateLead } from '../lib/leadValidation.js'
import { HttpError } from '../lib/HttpError.js'

export function createLeadsController({ leadsService, leadNotifier }) {
  return {
    async create(req, res) {
      // Bots get an identical-looking success response but nothing is stored.
      if (isHoneypotTripped(req.body)) return res.status(201).json({ ok: true })

      const result = validateLead(req.body)
      if (result.fields) throw new HttpError(422, 'Please check the highlighted fields.', { fields: result.fields })

      const saved = await leadsService.saveLead(result.value)
      res.status(201).json({ ok: true })

      // The lead is stored and the visitor already has their answer, so the email can never turn a saved
      // submission into a reported failure. notifyNewLead does not throw; the catch is a last safety net.
      try {
        await leadNotifier?.notifyNewLead(result.value, { id: saved?.id, createdAt: saved?.created_at })
      } catch (err) {
        console.error('[lead notification] unexpected error:', err)
      }
    },
  }
}
