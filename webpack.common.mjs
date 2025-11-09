import path from 'node:path'
import process from 'node:process'
import { fileURLToPath } from 'node:url'
import MiniCssExtractPlugin from 'mini-css-extract-plugin'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

/**
 * @returns {import('webpack').Configuration} webpack configuration
 */
export default () => {
  const isDev = process.env.NODE_ENV === 'development'

  return {
    context: path.resolve(__dirname, './src'),
    cache: {
      type: 'filesystem',
      buildDependencies: {
        config: [__filename],
      },
      cacheDirectory: path.resolve(__dirname, 'node_modules/.cache/webpack'),
    },
    resolve: {
      extensions: ['.js', '.ts', '.tsx', '.json'],
      alias: {
        '~': path.resolve(__dirname, 'src'),
      },
    },
    module: {
      rules: [
        {
          test: /\.tsx?$/,
          exclude: /node_modules/,
          use: ['babel-loader'],
        },
        {
          test: /\.scss$/,
          use: [isDev ? 'style-loader' : MiniCssExtractPlugin.loader, 'css-loader', 'postcss-loader', 'sass-loader'],
        },
        {
          test: /\.woff2?$/,
          type: 'asset/resource',
          generator: {
            filename: 'font/[name].[hash][ext][query]',
            emit: true,
          },
        },
        {
          //   test: /\.(jpg|jpeg|png|ico)$/i,
          test: /\.ico$/,
          type: 'asset/resource',
          generator: {
            filename: '[name].[hash][ext][query]',
            emit: true,
          },
        },
        {
          test: /\.(svg)$/,
          type: 'asset/resource',
          generator: {
            filename: 'images/[name].[hash][ext][query]',
            emit: true,
          },
        },
      ],
    },
    plugins: [
      new MiniCssExtractPlugin({
        filename: '[name].[contenthash].css',
        experimentalUseImportModule: true,
      }),
    ],
    output: {
      path: path.resolve(__dirname, './dist'),
      publicPath: '/',
      filename: '[name].bundle.js',
      hashFunction: 'xxhash64',
    },
  }
}
