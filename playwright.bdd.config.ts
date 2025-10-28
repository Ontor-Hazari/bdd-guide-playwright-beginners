import { defineBddConfig } from 'playwright-bdd';

export default defineBddConfig({
  features: ['features/**/*.feature'],  // Location of feature files
  steps: ['steps/**/*.ts'],            // Location of step definitions
  outputDir: 'tests/generated'         // Output directory for generated tests
});