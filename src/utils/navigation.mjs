export function nextActiveIndex(current, count, key) {
  if (count <= 0) return -1
  if (key === 'ArrowDown') return (current + 1) % count
  if (key === 'ArrowUp') return current <= 0 ? count - 1 : current - 1
  return current
}
