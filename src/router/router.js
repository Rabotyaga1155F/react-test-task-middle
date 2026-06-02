import {
  createRootRoute,
  createRoute,
  createRouter,
} from '@tanstack/react-router'
import RootLayout from '../components/layouts/root/RootLayout'
import ProductsPage from '../components/pages/products/ProductsPage'

const rootRoute = createRootRoute({
  component: RootLayout,
})

const indexRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/',
  component: ProductsPage,
})

const routeTree = rootRoute.addChildren([indexRoute])

export const router = createRouter({ routeTree })
