const path = require('path');
const TerserPlugin = require('terser-webpack-plugin');

module.exports = {
  mode: 'production',
  entry: {
    background: './src/background.ts'
  },
  output: {
    path: path.resolve(__dirname, 'dist/tool'),
    filename: '[name].js',
    clean: false
  },
  resolve: {
    extensions: ['.ts', '.js']
  },
  module: {
    rules: [
      {
        test: /\.ts$/,
        use: 'ts-loader',
        exclude: /node_modules/
      }
    ]
  },
  target: 'webworker',
  optimization: {
    minimize: true,
    minimizer: [
      new TerserPlugin({
        terserOptions: {
          compress: {
            drop_console: false, // Keep console for debugging, set to true to remove all console.log
            drop_debugger: true,
            pure_funcs: ['console.log'], // Add function names here to remove them: ['console.log', 'console.info']
            passes: 3 // Multiple passes for better compression
          },
          mangle: {
            // Obfuscate variable names
            toplevel: true,
            safari10: true,
            properties: false // Don't mangle property names to avoid breaking object access
          },
          format: {
            comments: false, // Remove all comments
            beautify: false, // Minify output
            ecma: 2020
          },
          ecma: 2020,
          keep_classnames: false,
          keep_fnames: false
        },
        extractComments: false, // Don't extract comments to separate file
        parallel: true
      })
    ]
  }
};

