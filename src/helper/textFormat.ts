/**
 * Truncate text to a specified length
 * @param text - Text to truncate
 * @param maxLength - Maximum length before truncation
 * @returns Truncated text with ellipsis if needed
 */
export function truncateText(text: string, maxLength: number): string {
  if (text.length <= maxLength) {
    return text;
  }
  return text.slice(0, maxLength).trim() + '...';
}

/**
 * Count the number of lines in text
 * @param text - Text to count lines
 * @returns Number of lines
 */
export function countLines(text: string): number {
  return text.split('\n').length;
}

/**
 * Check if article content should be truncated
 * @param content - Article content
 * @returns Boolean indicating if content should be truncated
 */
export function shouldTruncateArticle(content: string): boolean {
  const lines = countLines(content);
  return lines > 10 || content.length > 1000;
}

/**
 * Get preview text from HTML content
 * @param htmlContent - HTML content string
 * @param maxLength - Maximum length of preview
 * @returns Plain text preview
 */
export function getPreviewText(htmlContent: string, maxLength: number = 300): string {
  // Remove HTML tags
  const text = htmlContent.replace(/<[^>]*>/g, '');
  // Remove extra whitespace
  const cleaned = text.replace(/\s+/g, ' ').trim();
  return truncateText(cleaned, maxLength);
}

/**
 * Format number with thousand separators
 * @param num - Number to format
 * @returns Formatted number string
 */
export function formatNumber(num: number): string {
  if (num >= 1000000) {
    return (num / 1000000).toFixed(1) + 'M';
  } else if (num >= 1000) {
    return (num / 1000).toFixed(1) + 'K';
  }
  return num.toString();
}
