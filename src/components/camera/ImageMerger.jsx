export default function mergeImage(photo, signature, setFinalImage) {
    const canvas = document.createElement("canvas");
    const ctx = canvas.getContext("2d");

    const photoImg = new Image();
    const signImg = new Image();

    photoImg.src = photo;
    signImg.src = signature;

    photoImg.onload = () => {
        canvas.width = photoImg.width;
        canvas.height = photoImg.height + 150;

        ctx.drawImage(photoImg, 0, 0);

        signImg.onload = () => {
            ctx.drawImage(
                signImg,
                20,
                photoImg.height + 10,
                300,
                100
            );

            const merged = canvas.toDataURL("image/png");
            setFinalImage(merged);
        };
    };
}
