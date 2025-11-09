import type { GetProp, MenuProps } from 'antd'
import { ConfigProvider, Menu } from 'antd'
import { useMemo } from 'react'
import { Link, useLocation } from 'react-router-dom'
import routeData from '~/route-data'
import './style.scss'

type MenuItem = GetProp<MenuProps, 'items'>[number]

export default function SideNavigation() {
  const { hash } = useLocation()
  const items = useMemo<MenuItem[]>(() =>
    Object.entries(routeData).map(([groupTitle, routes]) => ({
      key: groupTitle,
      label: groupTitle,
      type: 'group',
      children: routes.map(([routeTitle, routeHash]) => ({
        key: routeHash,
        type: 'item',
        label: <Link to={routeHash}>{routeTitle}</Link>,
      })),
    })), [])

  return (
    <ConfigProvider
      theme={{
        components: {
          Menu: {
            activeBarBorderWidth: 0,
            itemHoverBg: 'transparent',
            itemActiveBg: 'transparent',
            itemSelectedBg: 'transparent',
            itemColor: 'black',
            itemHoverColor: 'red',
            itemSelectedColor: 'green',
          },
        },
      }}
    >
      <Menu className="side-navigation" items={items} />
    </ConfigProvider>
  )
}
