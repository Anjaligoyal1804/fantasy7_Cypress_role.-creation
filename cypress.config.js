const { defineConfig } = require("cypress");

module.exports = {
  e2e: {
    baseUrl: 'https://admin-develop.fantasy7.in/',  // Default to Dev B2B
    env: {
      dev: {
        b2b: 'https://admin-develop.fantasy7.in/',
        b2c: 'https://b2c-develop.fantasy7.in/login'
      },
      uat: {
        b2b: 'https://b2b-uat.fantasy7.in/',
        b2c: 'https://b2c-uat.fantasy7.in/'
      },
      prod: {
        b2b: 'https://b2b.fantasy7.in/',
        b2c: 'https://fantasy7.in/'
      }
    }
  }
};
