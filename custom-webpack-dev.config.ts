import {Configuration} from "webpack";
const config = require('./custom-webpack.config');

module.exports = {
  ...config,
  mode: 'development'
} as Configuration;
