// webpack.config.js
const path = require('path');
const sharedAliases = require('../../tsjippy-shared-functionality/js/webpack.aliases'); // Import your aliases
const externals = require('../../tsjippy-shared-functionality/js/webpack.externals');

module.exports = {
  mode: 'production',
  devtool: 'source-map',
  // You can define all your files as entry points here
  entry: {
    "2fa": './2fa.js',
    login: './login.js',
    logout: './logout.js',
    password_strength: './password_strength.js',
    qr_code_login: './qr_code_login.js',
  },
  output: {
    module: true,
    path: path.resolve(__dirname, '.'),
    filename: '[name].min.js', // Automatically uses the entry key name (e.g., main.min.js)
  },
  resolve: {
    alias: {
        ...sharedAliases,
    },
  },
  experiments: {
    outputModule: true,
  },


  externalsType: 'module',
  externals,
};