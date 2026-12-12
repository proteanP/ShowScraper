export const truncateTitle = (title, max = 80) =>
  title.length > max ? `${title.slice(0, max)}...` : title;

// Decode HTML entities and drop tags / extra whitespace from scraped text.
export const cleanText = (text) => {
  const raw = String(text ?? '').replace(/<\/(p|h\d|li|div)>/gi, ' ').replace(/<[^>]*>/g, '');
  const el = document.createElement('textarea');
  el.innerHTML = raw;
  return el.value.replace(/\s+/g, ' ').trim();
};

// First act of a bill: "A, B w/ C" -> "A".
export const headliner = (title) => title.split(/,| w\/| \+ | ft\.| feat\./i)[0].trim() || title;
