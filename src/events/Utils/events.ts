export const events = new Set<string>([
            // Pointer events
            'pointerover',
            'pointerenter',
            'pointerdown',
            'pointermove',
            'pointerup',
            'pointercancel',
            'pointerout',
            'pointerleave',
            'gotpointercapture',
            'lostpointercapture',
            'pointerrawupdate',

            // Keyboard events
            'keydown',
            'keypress',
            'keyup',

            // Other element events that may not expose `on*` properties
            'compositionstart',
            'compositionupdate',
            'compositionend',
            'focusin',
            'focusout',
            'touchstart',
            'touchmove',
            'touchend',
            'touchcancel',
            'scrollend',
        ]);