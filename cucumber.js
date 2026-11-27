// Configuração do Cucumber: onde estão os steps e quais relatórios gerar
export default {
  paths: ['features/**/*.feature'],
  import: ['features/support/**/*.js', 'features/step_definitions/**/*.js'],
  language: 'pt',
  format: [
    'progress-bar',
    'html:reports/index.html',
    'json:reports/cucumber-report.json',
  ],
  parallel: 2,
  retry: process.env.CI ? 1 : 0,
};
