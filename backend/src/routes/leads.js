import { Router } from 'express'
import { leadsLimiter } from '../middleware/rateLimit.js'

export function createLeadsRouter(controller) {
  const router = Router()
  router.post('/', leadsLimiter, controller.create)
  return router
}
