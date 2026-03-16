import React from "react";
import { useState } from "react";
import CameraCapture from "../components/camera/CameraCapture";
import SignatureCanvas from "../components/camera/SignatureCanvas";
import mergeImage from "../components/camera/ImageMerger";

export default function EmployeeDetails() {
    const [photo, setPhoto] = useState(null);
    const [signature, setSignature] = useState(null);
    const [finalImage, setFinalImage] = useState(null);

    const handleMerge = () => {
        console.log("PHOTO:", photo);
        console.log("SIGNATURE:", signature);

        mergeImage(photo, signature, setFinalImage);
    };


    return (
        <div className="p-6 flex flex-col gap-6">

            <h1 className="text-2xl font-bold">
                Identity Verification
            </h1>

            <CameraCapture setPhoto={setPhoto} />

            {photo && (
                <img src={photo} className="w-96 border" />
            )}

            <SignatureCanvas setSignature={setSignature} />

            <button
                onClick={handleMerge}
                className="bg-green-500 text-white px-4 py-2 rounded"
            >
                Merge Image
            </button>
            
            {finalImage && (
                <div className="mt-6">
                    <h2 className="text-xl font-semibold">Merged Result</h2>
                    <img src={finalImage} className="w-96 border mt-2" />
                </div>
            )}


        </div>
    );
}