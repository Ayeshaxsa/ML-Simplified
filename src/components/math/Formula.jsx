import React, { useEffect, useRef } from 'react';
import katex from 'katex';
import 'katex/dist/katex.min.css';

const Formula = ({ math, block = false, style = {} }) => {
    const containerRef = useRef(null);

    useEffect(() => {
        if (containerRef.current) {
            katex.render(math, containerRef.current, {
                throwOnError: false,
                displayMode: block,
            });
        }
    }, [math, block]);

    return (
        <span
            ref={containerRef}
            className={block ? "math-block" : "math-inline"}
            style={{
                color: 'var(--text-primary)',
                fontSize: block ? '1.1em' : '1em',
                ...style
            }}
        />
    );
};

export default Formula;
