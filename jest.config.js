module.exports = {
  moduleFileExtensions: ['js', 'json', 'ts'],
  rootDir: 'src',
  testRegex: '.*\\.spec\\.ts$',
  transform: {
    '^.+\\.(t|j)s$': ['ts-jest', { tsconfig: '<rootDir>/../tsconfig.test.json' }],
  },
  moduleNameMapper: {
    '^src/(.*)$': '<rootDir>/$1',
  },
  testEnvironment: 'node',
  collectCoverageFrom: [
    'features/events/**/*.(t|j)s',
    '!**/*.module.ts',
    '!**/*.spec.ts',
    '!**/*.dto.ts',
    '!**/*.port.ts',
    '!**/infrastructure/respositories/**',
  ],
  coverageDirectory: '../coverage',
  coverageThreshold: {
    global: { lines: 80, functions: 80, branches: 79, statements: 80 },
  },
};
