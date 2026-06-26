import { useRef, useState, useEffect } from "react";
import GlowButton from "./GlowButton";
import noMessages from "../data/noMessages";

function EscapeButton({ onMessageChange, yesButtonRef }) {
    const buttonRef = useRef(null);

    const [position, setPosition] = useState({ x: 50, y: 50 });

    useEffect(() => {
        if (!yesButtonRef.current) return;
    
        const yesRect = yesButtonRef.current.getBoundingClientRect();
        const noButtonWidth = 110; // approximate width of No button
        const spacing = 30; // gap between buttons
    
        // Position No button to the left of Yes button with no overlap
        const x = yesRect.left - noButtonWidth - spacing;
        const y = yesRect.top;
    
        setPosition({
            x,
            y
        });
    }, [yesButtonRef]);

    const [messageIndex, setMessageIndex] = useState(-1);

    useEffect(() => {
        if (messageIndex >= 0 && messageIndex < noMessages.length) {
            onMessageChange(noMessages[messageIndex]);
        }
    }, [messageIndex, onMessageChange]);

    function moveButton(e) {
        // Stop event bubbling to prevent triggering other elements
        if (e) {
            e.stopPropagation();
            e.preventDefault();
            if (e.nativeEvent) {
                e.nativeEvent.stopPropagation();
                e.nativeEvent.stopImmediatePropagation();
            }
        }

        if (!buttonRef.current) return;

        const rect = buttonRef.current.getBoundingClientRect();

        const width = rect.width;
        const height = rect.height;

        const padding = 20;

        let x;
        let y;

        x = Math.random() * (window.innerWidth - width - padding);
        y = Math.random() * (window.innerHeight - height - padding);

        setPosition({
            escaped: true,
            x,
            y
        });

        setMessageIndex(prev => Math.min((prev + 1) % noMessages.length, noMessages.length - 1));

    }

    return (
        <GlowButton
            ref={buttonRef}
            text="No 😔"
            type="no"
            onMouseEnter={moveButton}
            onClick={moveButton}
            onTouchStart={moveButton}
            style={{
                position: "absolute",
                left: `${position.x}px`,
                top: `${position.y}px`,
                zIndex: 9999
            }}
        />
    );
}

export default EscapeButton;