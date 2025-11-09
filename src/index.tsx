import { ConfigProvider, Layout } from 'antd'
import { StrictMode } from 'react'
import ReactDOM from 'react-dom/client'
import { HashRouter } from 'react-router-dom'
import AppRoutes from '~/components/app-routes'
import SideNavigation from '~/components/side-navigation'

const root = ReactDOM.createRoot(document.getElementById('root') as HTMLElement)

root.render(
  <StrictMode>
    <ConfigProvider theme={{ cssVar: true, hashed: false }}>
      <HashRouter>
        <Layout>
          <Layout.Header>header</Layout.Header>
          <Layout>
            <Layout.Sider width={256}>
              <SideNavigation />
            </Layout.Sider>
            <Layout.Content>
              <AppRoutes />
            </Layout.Content>
          </Layout>
        </Layout>
      </HashRouter>
    </ConfigProvider>
  </StrictMode>,
)
