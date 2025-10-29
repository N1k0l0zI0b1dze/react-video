import { useRef } from "react"


const VideoReveal = ({ onVideoEnd }) => {
    const wrappedRef = useRef(null);

    const handleVideoEnd = () => {
        wrappedRef?.current?.classList.add("opacity-0", "pointer-events-none");

        setTimeout(() => {
            onVideoEnd();
        }, 500);
    };


    return (
        <div
            ref={wrappedRef}
            onClick={handleVideoEnd}
            className="fixed top-0 left-0 w-full h-full z-50 transition-opacity duration-500"
        >
            <video autoPlay muted className="w-full h-full object-cover" onEnded={handleVideoEnd}>
                <source src="/door.mp4" type="video/mp4" />
            </video>
        </div>
    )
}

export default VideoReveal
