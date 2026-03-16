import React, { useRef, useEffect } from "react";
export default function CameraCapture({ setPhoto }) {
    const videoRef = useRef(null);
    const canvasRef = useRef(null);

    useEffect(() => {
        navigator.mediaDevices.getUserMedia({ video: true }).then((stream) => {
            videoRef.current.srcObject = stream;
        });
    }, []);

    const capturePhoto = () => {
        const canvas = canvasRef.current;
        const ctx = canvas.getContext("2d");

        canvas.width = 640;
        canvas.height = 480;

        ctx.drawImage(videoRef.current, 0, 0, canvas.width, canvas.height);

        const image = canvas.toDataURL("image/png");
        setPhoto(image);
    };

    return (
        <div className="flex flex-col items-center gap-3">
            <video ref={videoRef} autoPlay className="w-96 border"></video>

            <button
                onClick={capturePhoto}
                className="bg-blue-500 text-white px-4 py-2 rounded"
            >
                Capture Photo
            </button>

            <canvas ref={canvasRef} className="hidden"></canvas>
        </div>
    );
}