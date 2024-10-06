"use client"

import Image from "next/image"
import { useEffect, useState } from "react"
type LogoType = "open" | "close";

export function Logo(){
    const [src, setSrc] = useState<string>("/media/eye-open.webp");
    useEffect(() => {
        const changeImage = () => {
            setSrc(prevSrc => 
                prevSrc === "/media/eye-open.webp" ? "/media/eye-close.webp" : "/media/eye-open.webp"
            );
        };

        const intervalId = setInterval(changeImage, 1000);

        // Clean up the interval on component unmount
        return () => clearInterval(intervalId);
    }, []);
    console.log(src);
    const playSound = () => {
        const audio = new Audio('/media/meow2.mp3');  // Relative to the public directory
        audio.play();
      };
    return(
        <>
        
        <Image alt="$MEOW" height={350} width={350} onClick={playSound} className="meow-logo mt-3" src={"/media/eye-close.webp"} unoptimized={true}/>
        </>
    )
}