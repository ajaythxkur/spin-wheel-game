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
    return(
        <>
        
        <Image alt="$MEOW" height={350} width={350} className="meow-logo mt-3" src={"/media/eye-close.webp"} unoptimized={true}/>
        </>
    )
}