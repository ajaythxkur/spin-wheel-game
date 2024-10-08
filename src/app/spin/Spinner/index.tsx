"use client";
import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import { useWallet } from '@aptos-labs/wallet-adapter-react';
import { ABI } from '@/utils/env';
import { getAptosConfig } from '@/utils/getAptosConfig';
import { Coin } from '@/app/meowmin/Body';
import { coins } from '@/utils/coins';
import { toast } from 'sonner';
const aptos = getAptosConfig();

export default function Spinner() {
    const { account, signAndSubmitTransaction } = useWallet();
    const [coin, setCoin] = useState<Coin>(coins[0].asset_type as Coin);
    const items = [
        { id: 1, target: 2, multiplier: '2x', image: '/media/vector (7).png' },
        { id: 2, target: 10, multiplier: '10x', image: '/media/vector (7).png' },
        { id: 3, target: 0, multiplier: 'Null', image: '/media/vector (7).png' },
        { id: 4, target: 100, multiplier: '100x', image: '/media/vector (7).png' },
        { id: 5, target: 1000, multiplier: '1000x', image: '/media/vector (7).png' },
        { id: 6, target: 2, multiplier: '2x', image: '/media/vector (7).png' },
        { id: 7, target: 10, multiplier: '10x', image: '/media/vector (7).png' },
        { id: 8, target: 0, multiplier: 'Null', image: '/media/vector (7).png' },
        { id: 9, target: 20, multiplier: '20x', image: '/media/vector (7).png' },
    ];

    const [spinning, setSpinning] = useState(false);
    const [spinDegrees, setSpinDegrees] = useState(0); // Tracks the total rotation in degrees
    const [isInfiniteScrolling, setIsInfiniteScrolling] = useState(false);
    const [result, setResult] = useState<string | null>(null); // To store the result of the spin

    useEffect(() => {
        async function getCoinConfig() {
            try {
                const coin_config = await aptos.view({
                    payload: {
                        function: `${ABI}::meow_spin::get_coin_configuration`,
                        typeArguments: [],
                        functionArguments: []
                    }
                });
                const [coin_used, _] = coin_config;
                const c = coins.find((cn) => cn.name === coin_used);
                setCoin(c?.asset_type as Coin);
            } catch (error) {
                console.error(error);
            }
        }
        getCoinConfig();
    }, []);

    const startSpinning = async () => {
        try {
            if (!account?.address) {
                throw new Error("Connect your wallet");
            }

            // Start the transaction
            const pendingTxn = await signAndSubmitTransaction({
                sender: account.address,
                data: {
                    function: `${ABI}::meow_spin::spin_wheel`,
                    typeArguments: [coin],
                    functionArguments: []
                }
            });

            // Wait for the transaction to be confirmed
            const transaction = await aptos.waitForTransaction({ transactionHash: pendingTxn.hash });

            // Check if transaction is successful
            if (transaction.type === "user_transaction") {
                // Start infinite scrolling after transaction approval
                setIsInfiniteScrolling(true);

                // Stop infinite scrolling after 5 seconds
                setTimeout(() => {
                    setIsInfiniteScrolling(false);
                    setSpinning(true); // Start spinning after infinite scroll stops

                    // Handle the result
                    const eventType = `${ABI}::meow_spin::SpinEvent`;
                    const event = transaction.events.find((event) => event.type === eventType);
                    if (event) {
                        const target = event.data["win_multiplier"];
                        const targetIndex = items.findIndex((v) => v.target.toString() === target.toString());

                        const spinRounds = 5; // Total number of spins before stopping
                        const itemHeight = 150; // Adjust this based on your item height
                        const newSpinDegrees = -(spinRounds * items.length + targetIndex) * itemHeight;
                        setSpinDegrees(newSpinDegrees);

                        setTimeout(() => {
                            setSpinning(false);
                            setResult(items[targetIndex].multiplier); // Set the result based on the landed item
                        }, 10); // Wait for the spin to stop
                    }
                // }, 5000); // Infinite scrolling duration (5 seconds)
                }, 4000); // Infinite scrolling duration (8 seconds)
            }
        } catch (error: any) {
            if (typeof error === "string") {
                return toast.error(error);
            }
            toast.error(error.message);
        } finally {
            setSpinning(false);
        }
    };

    return (
        <div>
            <div className="spin-wrapper d-flex">
                <div className="center-view">
                    <Image src="/media/Margin.png" alt="arrow-left" height={281} width={32} />
                </div>
                <div className="spinner-wrapper">
                    <div 
                        className={`spinner ${isInfiniteScrolling ? 'infinite-scroll' : ''}`}
                        style={{
                            // transform: `translateY(${spinDegrees}px)`,
                            transition: spinning ? 'transform 4s cubic-bezier(0.68, -0.55, 0.27, 1.55)' : 'none',
                        }}
                    >
                        {items.map((item, index) => (
                            <div className={`spin-item`} key={item.id}>
                                <Image src={item.image} alt={`meow-logo-${index}`} height={108} width={140} />
                                <p>{item.multiplier}</p>
                            </div>
                        ))}
                    </div>
                </div>
                <div className="center-view">
                    <Image src="/media/Margin (1).png" alt="arrow-left" height={281} width={32} />
                </div>
            </div>
            <div className="text-center">
                <button onClick={startSpinning} className='connect-btn rounded-pill btn-2' disabled={spinning || isInfiniteScrolling}>
                    {spinning || isInfiniteScrolling ? 'Spinning...' : 'Spin'}
                </button>
            </div>

            {/* Display result */}
            {result && !spinning && (
                <div className="text-center mt-4">
                    <h3 className='text-light m-0'>Congratulations! You won {result}</h3>
                </div>
            )}
        </div>
    );
};
