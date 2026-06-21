;(async () => {
  try {
    const mod = await import('multiple-cucumber-html-reporter');
    const reporter = mod && mod.generate ? mod : (mod && mod.default ? mod.default : mod);

    reporter.generate({
  // Required
  jsonDir: 'reports', // ** Path to the JSON report directory **
  reportPath: 'reports/html', // ** Path to save the HTML report **
  // Optional metadata provided to show in the report
  metadata:{
      browser: {
          name: 'chromium',
          version: 'latest'
      },
      device: 'Local test machine',
      platform: {
          name: 'windows', // or macOS, Linux
          version: 'windows 11'
      }
  },
  customData: {
    title: 'Run info',
    data: [
      { label: 'Project', value: 'Parabank' },
      { label: 'Release', value: '1.0.0' },
      { label: 'Cycle', value: 'B11221.34321' },
      { label: 'Execution Start Time', value: new Date().toLocaleString() },
      { label: 'Execution End Time', value: new Date().toLocaleString() }
    ]
  }
    });
  } catch (err) {
    console.error('Failed to load report generator:', err);
    process.exit(1);
  }
})();
