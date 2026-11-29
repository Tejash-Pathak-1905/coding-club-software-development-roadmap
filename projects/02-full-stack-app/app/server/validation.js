export function taskTitle(value) {
  if (typeof value !== 'string') return null;
  const title = value.trim();
  return title && [...title].length <= 120 && !title.includes('\0') ? title : null;
}
