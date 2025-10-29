import { useState } from "react"
import VideoReveal from "../components/VideoReveal";


const VideoPage = () => {
    const [isVideoPlaying, setIsVideoPlaying] = useState(true);
    return (
        <div>
            <main className="flex min-h-dvh flex-col items-center justify-between p-24">
                {isVideoPlaying && <VideoReveal onVideoEnd={() => setIsVideoPlaying(false)}/>}
                <div>
                    <h1 className="text-4xl font-bold text-center">Welcome To React App</h1>
                    <p className="mt-4 text-lg text-center">
                        Lorem ipsum dolor sit amet consectetur adipisicing elit. Corporis accusamus tempora, aliquam culpa fuga omnis, in quibusdam rem esse explicabo possimus sit ducimus saepe ab accusantium alias repellat odio voluptatem.
                    </p>
                    <p className="mt-2 text-center">
                        Lorem, ipsum dolor sit amet consectetur adipisicing elit. Omnis in, voluptatem, quisquam amet ipsam ex cupiditate ipsum obcaecati reprehenderit ratione alias illum? Suscipit nesciunt debitis aut iusto optio aspernatur ullam?
                    </p>
                </div>
            </main>
        </div>
    )
}

export default VideoPage
