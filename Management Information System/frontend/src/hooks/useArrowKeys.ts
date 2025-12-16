import { useEffect } from 'react';

interface ArrowKeyHandlers {
    onLeft?: () => void;
    onRight?: () => void;
    onUp?: () => void;
    onDown?: () => void;
    onEnter?: () => void;
    onEscape?: () => void;
}

export const useArrowKeys = (handlers: ArrowKeyHandlers, enabled: boolean = true) => {
    useEffect(() => {
        if (!enabled) return;

        const handleKeyDown = (e: KeyboardEvent) => {
            switch (e.key) {
                case 'ArrowLeft':
                    e.preventDefault();
                    handlers.onLeft?.();
                    break;
                case 'ArrowRight':
                    e.preventDefault();
                    handlers.onRight?.();
                    break;
                case 'ArrowUp':
                    e.preventDefault();
                    handlers.onUp?.();
                    break;
                case 'ArrowDown':
                    e.preventDefault();
                    handlers.onDown?.();
                    break;
                case 'Enter':
                    handlers.onEnter?.();
                    break;
                case 'Escape':
                    handlers.onEscape?.();
                    break;
            }
        };

        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [handlers, enabled]);
};
