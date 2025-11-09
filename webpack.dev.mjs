import path from 'node:path'
import { fileURLToPath } from 'node:url'
import ReactRefreshWebpackPlugin from '@pmmmwh/react-refresh-webpack-plugin'
import ForkTsCheckerNotifierWebpackPlugin from 'fork-ts-checker-notifier-webpack-plugin'
import ForkTsCheckerWebpackPlugin from 'fork-ts-checker-webpack-plugin'
import HTMLPlugin from 'html-webpack-plugin'
import { merge } from 'webpack-merge'
import common from './webpack.common.mjs'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

export default () => {
  return merge(common(), {
    experiments: {
      lazyCompilation: false,
    },
    mode: 'development',
    devtool: 'source-map',
    entry: {
      index: './index.tsx',
    },
    plugins: [
      new ReactRefreshWebpackPlugin(),
      new HTMLPlugin({ template: 'index.html', favicon: 'favicon.ico' }),
      new ForkTsCheckerWebpackPlugin({
        typescript: { configFile: path.resolve(__dirname, 'tsconfig.json') },
      }),
      new ForkTsCheckerNotifierWebpackPlugin({ excludeWarnings: true }),
    ],
    devServer: {
      static: path.resolve(__dirname, './dist'),
      port: 3000,
      hot: true,
      compress: true,
      historyApiFallback: true,
      open: true,
      client: {
        progress: true,
        overlay: {
          warnings: false,
          errors: true,
        },
      },
    },
  })
}
