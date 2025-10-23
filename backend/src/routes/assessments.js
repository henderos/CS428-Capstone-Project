import express from 'express'

const router = express.Router()

// POST - Calculate gap analysis
router.post('/calculate', async (req, res) => {
  try {
    const { assessments } = req.body
    // assessments format: [{ subcategoryId, currentLevel, targetLevel }]

    // Calculate gaps
    const gaps = assessments.map(assessment => ({
      subcategoryId: assessment.subcategoryId,
      currentLevel: assessment.currentLevel,
      targetLevel: assessment.targetLevel,
      gap: assessment.targetLevel - assessment.currentLevel
    }))

    res.json({ gaps })
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

// POST - Generate report
router.post('/report', async (req, res) => {
  try {
    const { gaps } = req.body
    // TODO: Generate formatted report
    res.json({ message: 'Generate report from gap data' })
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

export default router
