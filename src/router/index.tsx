import { lazy, Suspense } from "react"
import { createBrowserRouter } from "react-router-dom"

const Home = lazy(() => import("@/pages/home"))
const Login = lazy(() => import("@/pages/login"))

const router = createBrowserRouter([
  {
    path: "/",
    element: <Suspense fallback={<div>加载中...</div>}><Home /></Suspense>,
  },
  {
    path: "/login",
    element: <Suspense fallback={<div>加载中...</div>}><Login /></Suspense>,
  },
])

export default router
