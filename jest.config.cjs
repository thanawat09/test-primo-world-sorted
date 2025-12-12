// jest.config.js
/** @type {import('ts-jest').JestConfigWithTsJest} */
module.exports = {
  preset: 'ts-jest',
  testEnvironment: 'node',
  // สามารถกำหนดโฟลเดอร์สำหรับไฟล์ test ได้
  testMatch: ["**/__tests__/**/*.ts", "**/?(*.)+(spec|test).ts"],
};