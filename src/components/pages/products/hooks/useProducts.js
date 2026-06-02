import { useEffect, useState } from 'react'
import { getProducts } from '../../../../services/api'

export const useProducts = () => {
  const [products, setProducts] = useState([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    getProducts()
      .then((productsList) => {
        setProducts(productsList)
      })
      .finally(() => {
        setIsLoading(false)
      })
  }, [])

  return {
    products,
    isLoading,
  }
}
