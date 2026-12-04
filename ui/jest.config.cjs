module.exports = {
  testEnvironment: 'jsdom',
  testMatch: ['<rootDir>/src/**/*.test.tsx'],
  transform: { '^.+\\.[tj]sx?$': '<rootDir>/../jest.transformer.cjs' },
  coverageProvider: 'v8',
  collectCoverageFrom: [
    'src/**/*.tsx',
    '!src/**/*.test.tsx',
  ],
  coverageThreshold: {
    global: {
      branches: 70,
      functions: 70,
      lines: 70,
      statements: 70,
    },
  },
}
