import React, { useState } from 'react';
import Image from 'next/image';

export default function Spinner() {
    const items = [
        { id: 1, multiplier: '2x', image: '/media/vector (7).png' },
        { id: 2, multiplier: '4x', image: '/media/vector (7).png' },
        { id: 3, multiplier: '10x', image: '/media/vector (7).png' },
        { id: 4, multiplier: 'Null', image: '/media/vector (7).png' },
        { id: 5, multiplier: '100x', image: '/media/vector (7).png' },
        { id: 6, multiplier: '15x', image: '/media/vector (7).png' }
    ];

    const [spinning, setSpinning] = useState(false);

    const startSpinning = () => {
        setSpinning(true);
        setTimeout(() => {
            setSpinning(false);
        }, 5000); 
    };

    return (
        <div>
            <div className="spin-wrapper d-flex">
                <div className="center-view">
                    <Image src="/media/Margin.png" alt="arrow-left" height={281} width={32} />
                </div>
                <div className="spinner" >
                    {items.map((item, index) => (
                        <div className={`spin-item`} key={item.id}>
                            <Image src={item.image} alt={`meow-logo-${index}`} height={108} width={140} />
                            <p>{item.multiplier}</p>
                        </div>
                    ))}
                </div>
                <div className="center-view">
                    <Image src="/media/Margin (1).png" alt="arrow-left" height={281} width={32} />
                </div>
            </div>
            <div className="text-center">
                {/* <button className='connect-btn rounded-pill btn-2'>Spin</button> */}
                <button onClick={startSpinning} className='connect-btn rounded-pill btn-2' disabled={spinning}>
                    {spinning ? 'Spinning...' : 'Spin'}
                </button>
            </div>

            {/* Display result */}
            {/* {result && !spinning && (
                <div className="text-center mt-4">
                    <h3>Congratulations! You won {result.multiplier}</h3>
                </div>
            )} */}
        </div>
    );
};


