import { describe, expect, test, vi } from 'vitest';

import { addKeyNavigationListener } from '../../../../infra/navigation/addKeyNavigationListener';
import { handleKeyNavigation } from '../../../../infra/navigation/keyNavigation';

describe('handleKeyNavigation', () => {
  test('deve incrementar o índice ao pressionar ArrowDown', () => {
    const items = [{ id: 1 }, { id: 2 }, { id: 3 }];
    const result = handleKeyNavigation({ key: 'ArrowDown', currentIndex: 0, items });
    expect(result.newIndex).toBe(1);
    expect(result.selectedId).toBe(2);
  });
  test('deve incrementar o índice ao pressionar j', () => {
    const items = [{ id: 1 }, { id: 2 }];
    const result = handleKeyNavigation({ key: 'j', currentIndex: 0, items });
    expect(result.newIndex).toBe(1);
  });
});
test('deve voltar ao índice 0 se pressionar ArrowDown no último item (Ciclo)', () => {
  const items = [{ id: 1 }, { id: 2 }];
  const result = handleKeyNavigation({ key: 'ArrowDown', currentIndex: 1, items });
  expect(result.newIndex).toBe(0);
});
test('deve decrementar o índice ao pressionar ArrowUp ou k', () => {
  const items = [{ id: 1 }, { id: 2 }, { id: 3 }];
  const result = handleKeyNavigation({ key: 'k', currentIndex: 0, items });
  expect(result.newIndex).toBe(2);
});
test('deve retornar comando focus-search ao pressionar /', () => {
  const result = handleKeyNavigation({ key: '/' });
  expect(result.command).toBe('focus-search');
});
test('deve retornar comando new-post ao pressionar n', () => {
  const result = handleKeyNavigation({ key: 'n' });
  expect(result.command).toBe('new-post');
});
describe('addKeyNavigationListener', () => {
  test('deve chamar onChange quando uma tecla de navegação for pressionada', () => {
    const onChangeMock = vi.fn();
    const items = [{ id: 1 }, { id: 2 }];
    const removeListener = addKeyNavigationListener({ items, onChange: onChangeMock });
    const event = new KeyboardEvent('keydown', { key: 'ArrowDown' });
    document.dispatchEvent(event);
    expect(onChangeMock).toHaveBeenCalledWith(items[0], 0);
    removeListener();
  });
});
test('NÃO deve navegar se o foco estiver em um input', () => {
  const onChangeMock = vi.fn();
  const removeListener = addKeyNavigationListener({ items: [{}], onChange: onChangeMock });
  const input = document.createElement('input');
  document.body.appendChild(input);
  input.focus();
  const event = new KeyboardEvent('keydown', { key: 'ArrowDown', bubbles: true });
  Object.defineProperty(event, 'target', { value: input, writable: true });
  input.dispatchEvent(event);
  expect(onChangeMock).not.toHaveBeenCalled();
  removeListener();
});
