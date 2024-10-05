"use client"
import Image from "next/image";

export function Vector() {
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
                <button className="btn rounded-pill btns btn1">GM $MEOW</button>
                <button className="btn rounded-pill btns btn2">SAY $MEOW</button>
                <button className="btn rounded-pill btns btn3">TWEET $MEOW</button>
                <button className="btn rounded-pill btns btn4">TG $MEOW</button>
            </div>
        </>
    )
}