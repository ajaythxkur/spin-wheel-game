"use client"
import { useWallet, WalletName } from "@aptos-labs/wallet-adapter-react"
import { toast } from "sonner";
import { useEffect, useState } from "react";
import { getAptosConfig } from "@/utils/getAptosConfig";
import { ABI, UPPER_BOUND } from "@/utils/env";

const aptos = getAptosConfig();

type SpinWheelConfig = {
    thousand_on_x: string;
    hundred_on_x: string;
    ten_on_x: string;
    two_on_x: string;
}

const defaultSpinWheelConfig: SpinWheelConfig = {
    thousand_on_x: "0.001",
    hundred_on_x: "0.01",
    ten_on_x: "8",
    two_on_x: "35",
}
export const upperBoundDivide = (num: number) => {
    return (num / Number(UPPER_BOUND)).toString()
}
export type Coin = `${string}::${string}::${string}`
export function Body() {
    const { account, signAndSubmitTransaction, wallets, connect, connected, disconnect } = useWallet();
    const [spinConfig, setSpinConfig] = useState<SpinWheelConfig>(defaultSpinWheelConfig);
    const [coin, setCoin] = useState<Coin>("0x1::aptos_coin::AptosCoin");
    const [mintSpinAmount, setMinSpinAmount] = useState<string>("0.1")
    const [currentCoin, setCurrenctCoin] = useState("")
    const [currMinAmt, setCurrMinAmt] = useState("")
    const onConfigSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            if (!account?.address) {
                throw new Error("Connect your wallet")
            }
            const { thousand_on_x, hundred_on_x, ten_on_x, two_on_x } = spinConfig;
            const functionArguments = [
                Number(thousand_on_x) * Number(UPPER_BOUND),
                Number(hundred_on_x) * Number(UPPER_BOUND),
                Number(ten_on_x) * Number(UPPER_BOUND),
                Number(two_on_x) * Number(UPPER_BOUND),
            ]
            const response = await signAndSubmitTransaction({
                sender: account.address,
                data: {
                    function: `${ABI}::meow_spin::set_wheel_configuration`,
                    typeArguments: [],
                    functionArguments
                }
            })
            await aptos.waitForTransaction({ transactionHash: response.hash })
            toast.success("Configuration updated")
        } catch (error: any) {
            if (typeof error === "string") {
                return toast.error(error)
            }
            toast.error(error.message)
        }
    }
    const onTokenConfigSubmit = async (e: React.FormEvent) => {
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
                    function: `${ABI}::meow_spin::set_coin_configuration`,
                    typeArguments: [coin],
                    functionArguments: [Number(mintSpinAmount) * Math.pow(10, coin_info.decimals)]
                }
            })
            await aptos.waitForTransaction({ transactionHash: response.hash })
            toast.success("Coin updated")
        } catch (error: any) {
            if (typeof error === "string") {
                return toast.error(error)
            }
            toast.error(error.message)
        }
    };
    const onWalletConnectRequest = async (walletName: WalletName) => {
        try {
            await connect(walletName);
        } catch (error) {
            console.warn(error);
        }
    };

    useEffect(() => {
        async function getConfig(){
            try {
                const config = await aptos.view({
                    payload: {
                        function: `${ABI}::meow_spin::get_configuration`,
                        typeArguments: [],
                        functionArguments: []
                    }
                });
                const [thousand_on_x, hundred_on_x, ten_on_x, two_on_x] = config;
                setSpinConfig({
                    thousand_on_x: upperBoundDivide(Number(thousand_on_x)),
                    hundred_on_x: upperBoundDivide(Number(hundred_on_x)),
                    ten_on_x: upperBoundDivide(Number(ten_on_x)),
                    two_on_x: upperBoundDivide(Number(two_on_x))
                })
            } catch (error) {
                console.error(error)
            }
        }
        getConfig()
    }, [])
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
                const [coin_used, min_spin_amount] = coin_config;
               
                setCurrenctCoin(coin_used as string);
                setCurrMinAmt(min_spin_amount as string)
            } catch (error) {
                console.error(error)
            }
        }
        getCoinConfig()
    }, [])

    return (
        <div className="row">
            <div className="col-12 text-center">
            {
                    !connected && wallets && wallets.map((wallet, idx) => (
                        <button className="btn btn-info" onClick={() => onWalletConnectRequest(wallet.name)} key={idx}>
                            {wallet.name}
                        </button>
                    ))
                }
                {
                    account &&
                    <div>
                        <button className="btn btn-danger" onClick={disconnect} >
                            Disconnect
                        </button>
                        <p>{account.address}</p>
                    </div>
                }
            </div>
            <div className="col-md-6">
                <form className="form p-3 border rounded" onSubmit={onConfigSubmit}>
                    <h4 className="text-center text-light">Config</h4>
                    <div className="mb-3">
                        <input
                            type="text"
                            name="1000x_percentage"
                            placeholder="1000x percentage"
                            className="form-control"
                            value={spinConfig.thousand_on_x}
                            onChange={(e) => setSpinConfig({ ...spinConfig, thousand_on_x: e.target.value })}
                        />
                    </div>
                    <div className="mb-3">
                        <input
                            type="text"
                            name="100x_percentage"
                            placeholder="100x percentage"
                            className="form-control"
                            value={spinConfig.hundred_on_x}
                            onChange={(e) => setSpinConfig({ ...spinConfig, hundred_on_x: e.target.value })}
                        />
                    </div>
                    <div className="mb-3">
                        <input
                            type="text"
                            name="10x_percentage"
                            placeholder="10x percentage"
                            className="form-control"
                            value={spinConfig.ten_on_x}
                            onChange={(e) => setSpinConfig({ ...spinConfig, ten_on_x: e.target.value })}
                        />
                    </div>
                    <div className="mb-3">
                        <input
                            type="text"
                            name="2x_percentage"
                            placeholder="2x percentage"
                            className="form-control"
                            value={spinConfig.two_on_x}
                            onChange={(e) => setSpinConfig({ ...spinConfig, two_on_x: e.target.value })}
                        />
                    </div>
                    <input
                        type="submit"
                        className="btn btn-success"
                    />
                </form>
            </div>
            <div className="col-md-6">
                <form className="form p-3 border rounded mb-3" onSubmit={onTokenConfigSubmit}>
                    <h4 className="text-center text-light">Token Config</h4>
                    <div className="mb-3">
                        <input
                            type="text"
                            name="coin"
                            placeholder="Coin"
                            className="form-control"
                            value={coin}
                            onChange={(e) => setCoin(e.target.value as Coin)}
                        />
                        <p className="text-white">Current coin: {currentCoin}</p>
                    </div>
                    <div className="mb-3">
                        <input
                            type="text"
                            name="min_spin_amount"
                            placeholder="Min spin amount"
                            className="form-control"
                            value={mintSpinAmount}
                            onChange={(e) => setMinSpinAmount(e.target.value)}
                        />
                        <p className="text-white">Current min amount with decimals: {currMinAmt}</p>
                    </div>
                    <input
                        type="submit"
                        className="btn btn-success"
                    />
                </form>
            </div>
        </div>
    )
}