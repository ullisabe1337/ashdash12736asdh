const fs = require('fs');
const path = require('path');

let config = null;

function loadConfig() {
  try {
    const configPath = path.join(__dirname, '..', 'config.json');
    const configData = fs.readFileSync(configPath, 'utf8');
    config = JSON.parse(configData);
    return config;
  } catch (error) {
    console.error('Error loading config.json:', error);
    return { trc20Wallet: '' };
  }
}

function getConfig() {
  if (!config) {
    config = loadConfig();
  }
  return config;
}

function updateConfig(newConfig) {
  try {
    const configPath = path.join(__dirname, '..', 'config.json');
    const updatedConfig = { ...getConfig(), ...newConfig };
    fs.writeFileSync(configPath, JSON.stringify(updatedConfig, null, 2), 'utf8');
    config = updatedConfig;
    return config;
  } catch (error) {
    console.error('Error updating config.json:', error);
    throw error;
  }
}

module.exports = {
  loadConfig,
  getConfig,
  updateConfig
};

