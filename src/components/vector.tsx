"use client"
import Image from "next/image";
import Link from "next/link";
import { toast } from "sonner";

export function Vector() {
    const playSound = () => {
        const audio = new Audio('/media/meow2.mp3');  // Relative to the public directory
        audio.play();
      };
    return (
        <>
            <div className="vec-main">
                {
                    Array.from({ length: 5 }).map((_, index) => (
                        <Image key={index} alt="$MEOW" height={133} width={182} className={`vectors vec-${index + 1} mt-3`} src={`/media/vector-${index + 1}.svg`} unoptimized={true} />
                    ))
                }
            </div>

            <div className="btn-main">
            <Link href={'/spin'} target="_blank">
                <button className="btn rounded-pill btns btn1" onClick={playSound}>$MEOW SPIN</button>
                </Link>
                <button className="btn rounded-pill btns btn2" onClick={playSound}>SAY $MEOW</button>
                <Link href={'https://x.com/Meowtos'} target="_blank">
                <button className="btn rounded-pill btns btn3">TWEET $MEOW</button>
                </Link>
                <Link href={'https://t.me/meowaptos'} target="_blank">
                <button className="btn rounded-pill btns btn4">TG $MEOW</button>
                </Link>
            </div>
            
        </>
    )
}