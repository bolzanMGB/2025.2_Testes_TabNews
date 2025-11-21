import { handleKeyNavigation } from './keyNavigation';

export function addKeyNavigationListener({ items = [], onChange, onCommand }) {
  let currentIndex = -1; // Começa sem seleção ou no 0, dependendo da sua preferência

  function handler(event) {
    const target = event.target;
    const isInput = target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.isContentEditable;

    if (isInput && event.key !== 'Escape') return;

    if (isInput) return;

    const result = handleKeyNavigation({
      key: event.key,
      currentIndex,
      items,
    });

    // Se houver mudança de índice, atualizamos
    if (result.newIndex !== undefined) {
      currentIndex = result.newIndex;
      // Evita o scroll padrão da página ao apertar setas
      if (['ArrowUp', 'ArrowDown'].includes(event.key)) {
        event.preventDefault();
      }
      onChange?.(items[currentIndex], currentIndex);
    }

    if (result.command) {
      // Previne que a tecla '/' seja digitada no input que vai abrir logo em seguida
      event.preventDefault();
      onCommand?.(result.command);
    }
  }

  document.addEventListener('keydown', handler);

  return () => {
    document.removeEventListener('keydown', handler);
  };
}
