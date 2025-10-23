// Subcategory model structure
// This will be implemented with Sequelize once database is configured

const SubcategoryModel = {
  id: 'string', // e.g., "GV.OC-01"
  functionName: 'string', // e.g., "Govern", "Identify", etc.
  categoryId: 'string', // e.g., "GV.OC"
  categoryName: 'string', // e.g., "Organizational Context"
  subcategoryId: 'string', // e.g., "GV.OC-01"
  subcategoryName: 'string', // Full name of the subcategory
  description: 'string', // Plain English description
  order: 'number' // For maintaining proper ordering
}

export default SubcategoryModel
