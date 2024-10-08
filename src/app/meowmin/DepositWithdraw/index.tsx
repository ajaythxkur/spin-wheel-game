"use client"

import React, { useCallback, useEffect, useState } from "react"
import { Coin } from "../Body"
import { getAptosConfig } from "@/utils/getAptosConfig"
import { ABI } from "@/utils/env"
import { coins } from "@/utils/coins"
import { useWallet } from "@aptos-labs/wallet-adapter-react"
import { toast } from "sonner"
const aptos = getAptosConfig()
export function DepositWithdraw() {
    const { account, signAndSubmitTransaction } = useWallet()
    const [depositAmount, setDepositAmount] = useState("0")
    const [withdrawAmount, setWithdrawAmount] = useState("0")
    const [bal, setBal] = useState("0")
    const [coin, setCoin] = useState<Coin>("0x1::aptos_coin::AptosCoin")
    const getPool = useCallback(async () => {
        try {
            const coin_info_array = await aptos.getFungibleAssetMetadata({
                options: {
                    where: {
                        asset_type: {
                            _eq: coin
                        }
                    }
                }
            });
            const coin_info = coin_info_array[0];
            if (!coin_info) {
                throw new Error("Incorrect coin")
            }
            const pool_data = await aptos.view({
                payload: {
                    function: `${ABI}::meow_spin::get_pool`,
                    typeArguments: [coin]
                }
            });
            console.log(pool_data)
            const [pool] = pool_data;
            const amt = Number(pool) / Math.pow(10, coin_info.decimals)
            setBal(amt.toString() + coin_info.symbol)

        } catch (error) {
            console.error(error)
        }
    }, [coin])
    const onDeposit = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            if (!account?.address) {
                throw new Error("Connect your wallet")
            }
            const coin_info_array = await aptos.getFungibleAssetMetadata({
                options: {
                    where: {
                        asset_type: {
                            _eq: coin
                        }
                    }
                }
            });
            const coin_info = coin_info_array[0];
            if (!coin_info) {
                throw new Error("Incorrect coin")
            }
            const response = await signAndSubmitTransaction({
                sender: account.address,
                data: {
                    function: `${ABI}::meow_spin::deposit_funds`,
                    typeArguments: [coin],
                    functionArguments: [Number(depositAmount) * Math.pow(10, coin_info.decimals)]
                }
            })
            await aptos.waitForTransaction({ transactionHash: response.hash })
            toast.success("Coin deposited")
        } catch (error: any) {
            if (typeof error === "string") {
                return toast.error(error)
            }
            toast.error(error.message)
        }
    }
    const onWithdraw = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            if (!account?.address) {
                throw new Error("Connect your wallet")
            }
            const coin_info_array = await aptos.getFungibleAssetMetadata({
                options: {
                    where: {
                        asset_type: {
                            _eq: coin
                        }
                    }
                }
            });
            const coin_info = coin_info_array[0];
            if (!coin_info) {
                throw new Error("Incorrect coin")
            }
            const response = await signAndSubmitTransaction({
                sender: account.address,
                data: {
                    function: `${ABI}::meow_spin::withdraw_funds`,
                    typeArguments: [coin],
                    functionArguments: [Number(withdrawAmount) * Math.pow(10, coin_info.decimals)]
                }
            })
            await aptos.waitForTransaction({ transactionHash: response.hash })
            toast.success("Coin withdrawn")
        } catch (error: any) {
            if (typeof error === "string") {
                return toast.error(error)
            }
            toast.error(error.message)
        }
    }
    useEffect(() => {
        getPool()
    }, [getPool])
    return (

        <React.Fragment>
            <div className="col-md-12 text-center">
                {
                    coins.map((savedCoin, index) => (
                        <button onClick={() => setCoin(savedCoin.asset_type as Coin)} key={index} className={`btn ${coin === savedCoin.asset_type ? "btn-success" : ""}`}>{savedCoin.name}</button>
                    ))
                }
                <h4 className="text-white">Pool Balance: {bal}</h4>
            </div>
            <div className="col-md-6">
                <form className="form p-3 border rounded mb-3" onSubmit={onDeposit}>
                    <h4 className="text-center text-light">Deposit</h4>
                    <div className="mb-3">
                        <input
                            type="text"
                            name="deposit"
                            placeholder="Amt"
                            className="form-control"
                            value={depositAmount}
                            onChange={(e) => setDepositAmount(e.target.value)}
                        />
                    </div>
                    <input
                        type="submit"
                        className="btn btn-success"
                    />
                </form>
            </div>
            <div className="col-md-6">
                <form className="form p-3 border rounded mb-3" onSubmit={onWithdraw}>
                    <h4 className="text-center text-light">Withdraw</h4>
                    <div className="mb-3">
                        <input
                            type="text"
                            name="withdraw"
                            placeholder="Amt"
                            className="form-control"
                            value={withdrawAmount}
                            onChange={(e) => setWithdrawAmount(e.target.value)}
                        />
                    </div>
                    <input
                        type="submit"
                        className="btn btn-success"
                    />
                </form>
            </div>

        </React.Fragment>
    )
}