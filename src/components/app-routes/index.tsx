import { lazy, Suspense } from 'react'
import { Route, Routes } from 'react-router-dom'
import routeData from '~/route-data'

function safeLazy(title: string, page: string) {
  return lazy(async () => {
    try {
      return await import(`~/docs/${page}`)
    }
    catch {
      return { default: () => (
        <div>
          🚧
          {title}
          页面正在建设中
        </div>
      ) }
    }
  })
}

export default function AppRoutes() {
  const routes = Object.values(routeData).flat().map(([title, path]) => ({
    path,
    Component: safeLazy(title, path),
  }))

  return (
    <Suspense fallback={<div>loading...</div>}>
      <Routes>
        {routes.map(({ path, Component }) => (
          <Route key={path} path={path} element={<Component />} />
        ))}
      </Routes>
    </Suspense>
  )
}
