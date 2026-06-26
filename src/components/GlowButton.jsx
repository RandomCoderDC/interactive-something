import { forwardRef } from "react";

const GlowButton = forwardRef(
    (
        {
            text,
            type,
            onClick,
            onMouseEnter,
            onTouchStart,
            style
        },
        ref
    ) => {

        const handleTouchStart = (e) => {
            e.stopPropagation();
            e.preventDefault();
            if (e.nativeEvent) {
                e.nativeEvent.stopImmediatePropagation();
            }
            onTouchStart?.(e);
        };

        const handleClick = (e) => {
            e.stopPropagation();
            e.preventDefault();
            if (e.nativeEvent) {
                e.nativeEvent.stopImmediatePropagation();
            }
            onClick?.(e);
        };

        return (
            <button
                ref={ref}
                className={`glow-btn ${type}`}
                onClick={handleClick}
                onMouseEnter={onMouseEnter}
                onTouchStart={handleTouchStart}
                style={style}
            >
                {text}
            </button>
        );

    }
);

export default GlowButton;