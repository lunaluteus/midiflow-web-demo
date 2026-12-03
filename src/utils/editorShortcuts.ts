import type { KeyboardEvent, MouseEvent } from 'react';

const editableSelector = 'input, select, textarea, [contenteditable]:not([contenteditable="false"])';

export function focusEditorOnMouseDown(event: MouseEvent<HTMLDivElement>) {
  if (event.button !== 0 || !(event.target instanceof Element)) return;
  if (event.target.closest(`${editableSelector}, button, a[href]`)) return;
  event.currentTarget.focus({ preventScroll: true });
}

export function getEditorShortcut(event: KeyboardEvent<HTMLDivElement>) {
  if (event.defaultPrevented || event.nativeEvent.isComposing) return;
  if (event.target instanceof Element && event.target.closest(editableSelector)) return;

  if (event.key === 'Delete' || event.key === 'Backspace') return 'delete';
  if (!event.ctrlKey && !event.metaKey) return;

  switch (event.key.toLowerCase()) {
    case 'c': return 'copy';
    case 'v': return 'paste';
    case 'd': return 'duplicate';
  }
}
