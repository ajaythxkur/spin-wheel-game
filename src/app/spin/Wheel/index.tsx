"use client"
import { useWallet } from "@aptos-labs/wallet-adapter-react";
import "./styles.css";
import React, { useCallback, useEffect, useState } from "react";
import { Wheel } from "react-custom-roulette";
import { ABI } from "@/utils/env";
import { getAptosConfig } from "@/utils/getAptosConfig";
import { toast } from "sonner";
import { coins } from "@/utils/coins";
const aptos = getAptosConfig();
import { Protest_Strike } from "next/font/google"
const font = Protest_Strike({ subsets: ["latin"], weight: "400" });

const options = [
    {
        idx: "2",
        text: "2x"
    },
    {
        idx: "1000",
        text: "1000x"
    },
    {
        idx: "0",
        text: "Next time!"
    },
    {
        idx: "100",
        text: "100x"
    },
    {
        idx: "10",
        text: "10x"
    },
];
const data = options.map((option) => {
    return {
        option: option.text
    }
})
// const data = [
//   {
//     image: {
//       uri: "https://images.ctfassets.net/vhp9jnid12wf/1LpNg2HgsR92tSd6UFl49L/b6246fc291865f90fda6dc37ea553a07/game.png",
//       landscape: true,
//       sizeMultiplier: 0.75,
//       offsetX: 0,
//     },


//   },
//   {
//     option: "7-day free trial",
//   },
//   {
//     image: {
//       uri: "https://images.ctfassets.net/vhp9jnid12wf/5JTVGwAj0qhtvfoyaigZP2/5de37d1887f91e8492a77b1745f2d563/boxing-gloves.png",
//       landscape: true,
//       sizeMultiplier: 0.75,
//       offsetX: 0,
//     },

//   },
//   {
//     option: "1 month free",
//   },
//   {
//     image: {
//       uri: "https://images.ctfassets.net/vhp9jnid12wf/7h6RcUFyE0fsF932oglivQ/2e3550131d35015b51569f1d8f55501a/football-ticket.png",
//       landscape: true,
//       sizeMultiplier: 0.75,
//       offsetX: 0,
//     },

//   },
//   {
//     option: "Next time!",
//   },
// ];

export function SpinWheel() {
    const { account, signAndSubmitTransaction } = useWallet();
    const [coin, setCoin] = useState<string>("")
    const [object, setObject] = useState<string | null>(null)
    const [mustSpin, setMustSpin] = useState(false);
    const [prizeNumber, setPrizeNumber] = useState(0);
    const [canSpin, setCanSpin] = useState(false);
    const handleSpinClick = async () => {
        try {
            if (!account?.address) {
                throw new Error("Connect your wallet")
            }
            const pendingTxn = await signAndSubmitTransaction({
                sender: account.address,
                data: {
                    function: `${ABI}::meow_spin::spin_wheel`,
                    typeArguments: [coin],
                    functionArguments: []
                }
            })
            const transaction = await aptos.waitForTransaction({ transactionHash: pendingTxn.hash })
            const eventType = `${ABI}::meow_spin::SpinEvent`;
            if (transaction.type === "user_transaction") {
                const event = transaction.events.find((event) => event.type === eventType);
                if (event) {
                    const num = event.data["win_multiplier"];
                    const targetIndex = options.findIndex((v) => v.idx.toString() === num.toString());
                    setPrizeNumber(targetIndex)
                    setMustSpin(true);
                    const obj = event.data["claim_object"];
                    console.log(obj, num)
                    if (num !== "0") {
                        setObject(obj)
                    }
                }
            }

        } catch (error: any) {
            if (typeof error === "string") {
                return toast.error(error)
            }
            toast.error(error.message)
        }

    };
    const handleClaimClick = async (addr: string) => {
        try {
            if (!account?.address) {
                throw new Error("Connect your wallet")
            }
            const claimInfo = await aptos.view({
                payload: {
                    function: `${ABI}::meow_spin::get_claim_details`,
                    typeArguments: [],
                    functionArguments: [addr]
                }
            });
            const coinUsed = coins.find((c) => c.name === claimInfo[0])
            const response = await signAndSubmitTransaction({
                sender: account.address,
                data: {
                    function: `${ABI}::meow_spin::claim_winnings`,
                    typeArguments: [coinUsed?.asset_type as string],
                    functionArguments: [addr]
                }
            })
            await aptos.waitForTransaction({ transactionHash: response.hash })
            toast.success("Congrats on winning!!!");
            setObject(null)
        } catch (error: any) {
            if (typeof error === "string") {
                return toast.error(error)
            }
            toast.error(error.message)
        }
    }
    const getClaim = useCallback(async () => {
        try {
            if (!account?.address) {
                throw new Error("Connect your wallet")
            }
            const claim_vector = await aptos.view({
                payload: {
                    function: `${ABI}::meow_spin::get_user_wins`,
                    typeArguments: [],
                    functionArguments: [account.address]
                }
            });
            const [array] = claim_vector;
            if (Array.isArray(array) && array.length > 0) {
                const addr = array[0];
                // const claimInfo = await aptos.view({
                //     payload: {
                //         function: `${ABI}::meow_spin::get_claim_details`,
                //         typeArguments: [],
                //         functionArguments: [addr]
                //     }
                // });
                // const targetIndex = options.findIndex((v) => v.idx.toString() === claimInfo[2] as string);
                // setPrizeNumber(targetIndex)
                // setMustSpin(true);
                setObject(addr)
            } else {
                setObject(null)
            }
        } catch (error) {
            console.error(error)
            setObject(null)
        }
    }, [account?.address])
    useEffect(() => {
        getClaim()
    }, [getClaim])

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
                const c = coins.find((cn) => cn.name === coin_used)
                setCoin(c?.asset_type as string);
                setCanSpin(true)
            } catch (error) {
                console.error(error)
            }
        }
        getCoinConfig()
    }, [])
    return (
        <>
            <div className="wheel-container pt-4">
                <Wheel
                    mustStartSpinning={mustSpin}
                    prizeNumber={prizeNumber}
                    data={data}
                    outerBorderColor={"#fff"}
                    outerBorderWidth={10}
                    innerBorderColor={"tranparent"}
                    radiusLineColor={"#fff"}
                    radiusLineWidth={1}
                    textColors={["#fff"]}
                    textDistance={60}
                    fontSize={18}
                    fontWeight={500}
                    startingOptionIndex={0}
                    backgroundColors={[
                        "#5B1D42",
                        "#136279",
                        "#2D0E21",
                        "#55B000",
                        "#EC61A4",
                    ]}
                    onStopSpinning={() => {
                        setMustSpin(false);
                    }}
                    fontFamily={font.style.fontFamily}
                    fontStyle={font.style.fontStyle}
                />
                {
                    object
                        ?
                        <button className="spin-button" onClick={() => handleClaimClick(object)}>
                            CLAIM
                        </button>
                        :
                        <button className="spin-button" onClick={handleSpinClick} disabled={!canSpin}>
                            SPIN
                        </button>
                }
            </div>
        </>
    );

};
