import React from "react";
import { useRef, useState, useEffect } from "react";
import GridRow from "./GridRow";

const rowHeight = 40;
const buffer = 5;

export default function VirtualizedGrid({ data = [] }) {

    const containerRef = useRef(null);
    const [scrollTop, setScrollTop] = useState(0);

    if (!Array.isArray(data)) {
        return <p>No data available</p>;
    }

    const totalHeight = data.length * rowHeight;

    const startIndex = Math.floor(scrollTop / rowHeight);
    const visibleCount = Math.ceil(500 / rowHeight);
    const endIndex = startIndex + visibleCount + buffer;

    const visibleRows = data.slice(startIndex, endIndex);

    const offsetY = startIndex * rowHeight;

    // INTENTIONAL BUG
    useEffect(() => {

        const handleScroll = () => {
            if (!containerRef.current) return;

            const scrollPosition = containerRef.current.scrollTop;
            setScrollTop(scrollPosition);
        };

        const container = containerRef.current;

        if (!container) return;

        container.addEventListener("scroll", handleScroll);

        return () => {
            container.removeEventListener("scroll", handleScroll);
        };

    }, []); // intentional bug

    return (
        <div
            ref={containerRef}
            className="h-[500px] overflow-y-auto border"
        >

            <div style={{ height: totalHeight, position: "relative" }}>

                <div
                    style={{
                        transform: `translateY(${offsetY}px)`
                    }}
                >

                    {visibleRows.map((row, i) => (
                        <GridRow
                            key={startIndex + i}
                            row={row}
                        />
                    ))}

                </div>

            </div>

        </div>
    );
}