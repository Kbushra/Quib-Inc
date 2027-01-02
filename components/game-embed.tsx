"use client";

import { useRef, useState } from "react";

export default function GameEmbed({ src, title, width, height }: { src: string; title: string, width: number, height: number }) {
    const [loaded, setLoaded] = useState(false);
    const frame = useRef<HTMLIFrameElement>(null);

    return (
        <div className="w-fit h-fit">
            <div className="relative border-2 border-ink bg-night shadow-pixel max-w-[90lvw]"
            style={{width: `${width}px`, height: `${height}px`}}>
                {
                    loaded ?
                    <iframe
                        ref={frame}
                        src={src}
                        title={title}
                        allow="autoplay; fullscreen"
                        allowFullScreen
                        className="border-0 bg-night w-1/1 h-1/1 overflow-clip"
                        scrolling="no"
                    />
                    :
                    <div className={"absolute inset-0 flex flex-col items-center justify-center gap-4 bg-night p-6 text-center text-paper"}>
                        <button className="panel centred bg-accent! border-paper! font-display! shadow-none!"
                        type="button" onClick={() => setLoaded(true)}>
                            Play
                        </button>
                    </div>
                }
            </div>
        {loaded && (
            <button
            type="button"
            onClick={() => frame.current?.requestFullscreen?.()}
            className="mt-4 panel centred"
            >
            fullscreen
            </button>
        )}
        </div>
    );
}
