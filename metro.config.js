const { getDefaultConfig } = require('expo/metro-config');
const { withNativeWind } = require('nativewind/metro');

// Monkey-patch Node.js http module to fix header issues
const originalSetHeader = require('http').OutgoingMessage.prototype.setHeader;
require('http').OutgoingMessage.prototype.setHeader = function (name, value) {
  if (name === 'X-React-Native-Project-Root') {
    value = value.replace(/[^a-zA-Z0-9\-_/\\:\.]/g, '-'); // Sanitize path
  }
  return originalSetHeader.call(this, name, value);
};

const config = getDefaultConfig(__dirname);

module.exports = withNativeWind(config, { input: './global.css' });