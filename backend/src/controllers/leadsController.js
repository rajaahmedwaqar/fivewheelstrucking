import { isHoneypotTripped, validateLead } from '../lib/leadValidation.js'
import { HttpError } from '../lib/HttpError.js'

export function createLeadsController({ leadsService }) {
  return {
    async create(req, res) {
      // Bots get an identical-looking success response but nothing is stored.
      if (isHoneypotTripped(req.body)) return res.status(201).json({ ok: true })

      const result = validateLead(req.body)
      if (result.fields) throw new HttpError(422, 'Please check the highlighted fields.', { fields: result.fields })

      await leadsService.saveLead(result.value)
      res.status(201).json({ ok: true })
    },
  }
}
