import { useRef } from "react";


const ControlVideo = () => {

    const videoRef = useRef(null);

    const handlePlay = () =>  videoRef.current?.play();
    const handlePause = () => videoRef.current?.pause();

    return (
        <div>
            <video
                ref={videoRef}
                src="/door.mp4"
                type="video/mp4"
                width="600"
                muted
                controls
                poster="/react.svg"
            > //autoPlay, loop
            </video>

            <div>
                <button onClick={handlePlay} className="bg-purple-600">Play ▶️</button>
                <button onClick={handlePause} className="bg-purple-600">Pause ⏸️</button>
            </div>
        </div>
    )
}

export default ControlVideo
