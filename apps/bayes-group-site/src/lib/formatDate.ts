export function formatArticleDate(dateStr: string): string {
  // Expected format YYYY-MM-DD
  const [year, month, day] = dateStr.split('-');
  const months = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December',
  ];
  const m = parseInt(month, 10);
  const d = parseInt(day, 10);
  if (!m || !d) return dateStr;
  return `${months[m - 1]} ${d}, ${year}`;
}
