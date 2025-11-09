type RouteData = Record<string, [string, string][]>

// 在浏览器开发者工具中运行
function getRouteData() {
  // $0 是当前选中的元素
  let $0: HTMLElement
  const root = $0!
  const children = root.children
  const routeData: RouteData = {}
  let currentGroup: string | null = null

  for (let i = 0; i < children.length; i++) {
    const child = children[i]

    if (child.tagName === 'DIV') {
      currentGroup = child.textContent.trim()
      if (currentGroup) {
        routeData[currentGroup] = []
      }
    }
    else if (child.tagName === 'A' && currentGroup) {
      const title = child.textContent.trim()
      if (title) {
        routeData[currentGroup].push([title, title.toLowerCase().split(' ').join('-')])
      }
    }
  }

  // 开发者工具内置命令
  copy(routeData)
}
