import express from 'express'

const router = express.Router()

// GET all subcategories
router.get('/', async (req, res) => {
  try {
    // TODO: Implement database query
    res.json({ message: 'Get all subcategories' })
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

// GET subcategories by function
router.get('/function/:functionName', async (req, res) => {
  try {
    const { functionName } = req.params
    // TODO: Implement database query filtered by function
    res.json({ message: `Get subcategories for ${functionName} function` })
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

// GET single subcategory by ID
router.get('/:id', async (req, res) => {
  try {
    const { id } = req.params
    // TODO: Implement database query for single subcategory
    res.json({ message: `Get subcategory ${id}` })
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

export default router
