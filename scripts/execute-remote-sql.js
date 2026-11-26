import fs from 'fs';
import { execFileSync } from 'child_process';

const token = process.env.SUPABASE_ACCESS_TOKEN;
if (!token) {
  throw new Error('SUPABASE_ACCESS_TOKEN environment variable is required.');
}
const projectRef = 'fszgvzgpckiqtzxlpsqa';
const endpoint = `https://api.supabase.com/v1/projects/${projectRef}/database/query`;

export function executeSql(sql) {
  const payload = JSON.stringify({ query: sql });
  const tmpFile = `/tmp/sql_query_${Date.now()}.json`;
  fs.writeFileSync(tmpFile, payload, 'utf-8');

  try {
    const stdout = execFileSync('curl', [
      '-s',
      '-S',
      '--connect-timeout', '15',
      '--max-time', '120',
      '-X', 'POST',
      endpoint,
      '-H', `Authorization: Bearer ${token}`,
      '-H', 'Content-Type: application/json',
      '-d', `@${tmpFile}`
    ], { encoding: 'utf-8' });

    return stdout;
  } finally {
    if (fs.existsSync(tmpFile)) {
      fs.unlinkSync(tmpFile);
    }
  }
}

// If invoked as a script with a filename argument:
if (process.argv[1] && process.argv[1].endsWith('execute-remote-sql.js')) {
  const filePath = process.argv[2];
  if (!filePath) {
    console.error('Usage: node scripts/execute-remote-sql.js <sql_file>');
    process.exit(1);
  }

  console.log(`Executing SQL file ${filePath}...`);
  const sql = fs.readFileSync(filePath, 'utf-8');
  console.log(`SQL length: ${sql.length} characters.`);
  const res = executeSql(sql);
  console.log('Result (first 500 chars):', res.substring(0, 500));
}
