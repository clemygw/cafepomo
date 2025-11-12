import { createContext, useContext, useState, useEffect } from 'react'

/**
 * Shape Context
 * Manages timer shape selection and persistence
 */
const ShapeContext = createContext(null)

const shapes = {
  circle: {
    id: 'circle',
    name: 'Circle',
    description: 'Classic circular timer',
  },
  'coffee-cup': {
    id: 'coffee-cup',
    name: 'Coffee Cup',
    description: 'Fills like a cup of coffee',
  },
}

export function ShapeProvider({ children }) {
  const [currentShapeId, setCurrentShapeId] = useState('circle')

  // Load shape from localStorage on mount
  useEffect(() => {
    const savedShape = localStorage.getItem('pomotype_shape')
    if (savedShape && shapes[savedShape]) {
      setCurrentShapeId(savedShape)
    }
  }, [])

  const setShape = (shapeId) => {
    if (shapes[shapeId]) {
      setCurrentShapeId(shapeId)
      localStorage.setItem('pomotype_shape', shapeId)
    }
  }

  const currentShape = shapes[currentShapeId]

  const value = {
    currentShapeId,
    currentShape,
    shapes,
    setShape,
  }

  return <ShapeContext.Provider value={value}>{children}</ShapeContext.Provider>
}

export function useShape() {
  const context = useContext(ShapeContext)
  if (!context) {
    throw new Error('useShape must be used within a ShapeProvider')
  }
  return context
}

export default ShapeContext
