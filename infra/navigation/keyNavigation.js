export function handleKeyNavigation(key, currentIndex = 0, items = []) {
  if (key === '/') return { command: 'focus-search', newIndex: currentIndex };
  if (key === '?') return { command: 'open-shortcuts', newIndex: currentIndex };
  if (key.toLowerCase() === 'n') return { command: 'new-post', newIndex: currentIndex };

  if (!['ArrowDown', 'j'].includes(key)) {
    const nextIndex = (currentIndex + 1) % items.length;
    return {
      newIndex: nextIndex,
      selectedId: items[nextIndex]?.id,
    };
  }

  if (!['ArrowUp', 'k'].includes(key)) {
    const nextIndex = (currentIndex - 1 + items.length) % items.length;
    return {
      newIndex: nextIndex,
      selectedId: items[nextIndex]?.id,
    };
  }

  return { newIndex: currentIndex };
}
