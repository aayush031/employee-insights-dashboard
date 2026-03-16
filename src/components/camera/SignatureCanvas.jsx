import React, { useRef, useState } from "react";

export default function SignatureCanvas({ setSignature }) {

    const canvasRef = useRef(null);
    const [drawing, setDrawing] = useState(false);

    const startDrawing = (e) => {
        const ctx = canvasRef.current.getContext("2d");

        ctx.beginPath();
        ctx.moveTo(
            e.nativeEvent.offsetX,
            e.nativeEvent.offsetY
        );

        setDrawing(true);
    };

    const draw = (e) => {

        if (!drawing) return;

        const ctx = canvasRef.current.getContext("2d");

        ctx.lineWidth = 2;
        ctx.lineCap = "round";

        ctx.lineTo(
            e.nativeEvent.offsetX,
            e.nativeEvent.offsetY
        );

        ctx.stroke();
    };

    const stopDrawing = () => {

        setDrawing(false);

        const image = canvasRef.current.toDataURL("image/png");

        setSignature(image);
    };

    return (
        <div className="mt-6">

            <h2 className="font-semibold mb-2">
                Draw Signature
            </h2>

            <canvas
                ref={canvasRef}
                width={500}
                height={200}
                className="border bg-white"
                onMouseDown={startDrawing}
                onMouseMove={draw}
                onMouseUp={stopDrawing}
                onMouseLeave={stopDrawing}
            />

        </div>
    );
}
