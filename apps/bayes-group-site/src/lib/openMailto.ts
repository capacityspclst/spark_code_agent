export function openMailto(href: string): void {
  // Navigate to the mailto link
  // This function is isolated for easier testing/mocking
  window.location.href = href;
}
