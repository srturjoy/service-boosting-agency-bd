import { useEffect, useRef, useCallback } from 'react';

/**
 * Enhanced modal history hook:
 * 1. Coordinates with browser history so Back button (desktop or mobile) closes the modal
 *    without leaving or reloading the website.
 * 2. Locks body scroll when open.
 * 3. Handles ESC key.
 * 4. Ensures closing via UI (X button, backdrop, close button) cleanly pops the history state.
 */
export function useModalHistory(
  modalKey: string,
  isOpen: boolean,
  onClose: () => void
) {
  const isPushedRef = useRef(false);
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;

  useEffect(() => {
    if (isOpen) {
      // Lock body scroll
      const originalOverflow = document.body.style.overflow;
      document.body.style.overflow = 'hidden';

      // Push history state if not already pushed for this modal
      if (!isPushedRef.current) {
        window.history.pushState({ modalOpen: modalKey }, '', window.location.href);
        isPushedRef.current = true;
      }

      const handlePopState = (e: PopStateEvent) => {
        if (isPushedRef.current) {
          isPushedRef.current = false;
          onCloseRef.current();
        }
      };

      const handleKeyDown = (e: KeyboardEvent) => {
        if (e.key === 'Escape') {
          handleClose();
        }
      };

      window.addEventListener('popstate', handlePopState);
      window.addEventListener('keydown', handleKeyDown);

      return () => {
        document.body.style.overflow = originalOverflow;
        window.removeEventListener('popstate', handlePopState);
        window.removeEventListener('keydown', handleKeyDown);
      };
    } else {
      isPushedRef.current = false;
    }
  }, [isOpen, modalKey]);

  const handleClose = useCallback(() => {
    if (isPushedRef.current) {
      isPushedRef.current = false;
      // Revert the history state we pushed
      try {
        window.history.back();
      } catch {
        // Fallback
      }
    }
    onCloseRef.current();
  }, []);

  return { handleClose };
}
