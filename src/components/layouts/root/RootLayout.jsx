import { Outlet } from '@tanstack/react-router'

const RootLayout = () => {
  return (
    <div className="app">
      <Outlet />
    </div>
  )
}

export default RootLayout
