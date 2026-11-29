import { pathToFileURL } from 'node:url';

export function formatStudyTime(args) {
  if (!args.length) throw new Error('Enter at least one duration in minutes.');
  let total = 0;
  for (const input of args) {
    if (!/^\d+$/.test(input)) throw new Error('Use nonnegative whole minutes.');
    total += Number(input);
    if (!Number.isSafeInteger(total)) throw new Error('Total is too large.');
  }
  return `${Math.floor(total / 60)}h ${total % 60}m`;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  try {
    console.log(formatStudyTime(process.argv.slice(2)));
  } catch (error) {
    console.error(error.message);
    process.exitCode = 1;
  }
}
