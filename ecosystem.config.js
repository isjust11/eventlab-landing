module.exports = {
  apps: [
    {
      name: 'eventlab-landing',
      cwd: __dirname,
      script: 'node_modules/next/dist/bin/next',
      args: 'start -p 3300',
      instances: 1,
      autorestart: true,
      watch: false,
      max_memory_restart: '1G',
      env: {
        NODE_ENV: 'production',
        PORT: 3300,
      },
      log_date_format: 'YYYY-MM-DD HH:mm:ss',
      error_file: './logs/error.log',
      out_file: './logs/output.log',
      merge_logs: true,
    },
  ],
};
