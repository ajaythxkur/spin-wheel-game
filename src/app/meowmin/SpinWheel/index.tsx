"use client"

import { useWallet } from "@aptos-labs/wallet-adapter-react"
import { getAptosConfig } from "@/utils/getAptosConfig";
import { ABI } from "@/utils/env";
import { useCallback, useEffect, useState } from "react";
import { Coin } from "../Body";
import { coins } from "@/utils/coins";
import { toast } from "sonner";
const aptos = getAptosConfig();
export function SpinWheel(){
    const { account, signAndSubmitTransaction } = useWallet();
    const [coin, setCoin] = useState<Coin>("0x1::aptos_coin::AptosCoin")
    const [claims, setClaims] = useState<string[]>([])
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
                const c = coins.find((cn)=> cn.name === coin_used)
                setCoin(c?.asset_type as Coin);
            } catch (error) {
                console.error(error)
            }
        }
        getCoinConfig()
    }, [])
    const spinWheel = async() => {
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
                    toast.success(`Won ${event.data["win_multiplier"]}x`)
                }
            }
            getClaim()
        } catch (error: any) {
            if (typeof error === "string") {
                return toast.error(error)
            }
            toast.error(error.message)
        }
    }
    const onClaim = async(addr: string) => {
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
            const [cointype, win, multiplier] = claimInfo;
            const coinUsed = coins.find((c) => c.name === cointype)
            const coin_info_array = await aptos.getFungibleAssetMetadata({
                options: {
                    where: {
                        asset_type: {
                            _eq: coinUsed?.asset_type
                        }
                    }
                }
            });
            const coin_info = coin_info_array[0];
            if(!confirm(`You are claiming ${Number(win) / Math.pow(10, coin_info.decimals)} ${cointype} (${multiplier}x)`)){
                throw new Error("Claim cancelled")
            }
            
            const response = await signAndSubmitTransaction({
                sender: account.address,
                data: {
                    function: `${ABI}::meow_spin::claim_winnings`,
                    typeArguments: [coinUsed?.asset_type as string],
                    functionArguments: [addr]
                }
            })
            await aptos.waitForTransaction({ transactionHash: response.hash })
            toast.success("Claimed");
            getClaim()
        } catch (error: any) {
            if (typeof error === "string") {
                return toast.error(error)
            }
            toast.error(error.message)
        }
    }
    const getClaim = useCallback(async()=>{
        try {
            if(!account?.address) {
                throw new Error("Connect your wallet")
            }
            const claim_vector = await aptos.view({
                payload: {
                    function: `${ABI}::meow_spin::get_user_wins`,
                    typeArguments: [],
                    functionArguments: [account.address]
                }
            });
            const [claimArr] = claim_vector;
            setClaims(claimArr as string[])
        } catch (error) {
            console.error(error)
        }
    },[account?.address])
    useEffect(()=>{
        getClaim()
    },[getClaim])
    return(
        <div className="row my-4">
            <div className="col-md-12 text-center">
                <button className="btn btn-danger" onClick={spinWheel}>Spin</button>
                
                <div>
                    {
                        claims.map((v)=>(
                            <button key={v} className="btn btn-success" onClick={()=>onClaim(v)}>Claim</button>
                        ))
                    }
                </div>
            </div>
        </div>
    )
}