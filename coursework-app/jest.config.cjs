module.exports = {
  testEnvironment: 'jsdom',
  testEnvironmentOptions: { url: 'http://localhost' },
  testMatch: ['<rootDir>/src/**/*.test.ts'],
  transform: { '^.+\\.[tj]sx?$': '<rootDir>/../jest.transformer.cjs' },
  coverageProvider: 'v8',
  collectCoverageFrom: [
    'src/data/metrics.ts',
    'src/data/resultStorage.ts',
  ],
}
