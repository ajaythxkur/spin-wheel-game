"use client"
import { useWallet } from "@aptos-labs/wallet-adapter-react"
import { toast } from "sonner";
import { MeowSpin } from "@/lib/aptos";
import { useState } from "react";

type SpinWheelConfig = {
    thousand_on_x: string;
    hundred_on_x: string;
    ten_on_x: string;
    two_on_x: string;
}

const defaultSpinWheelConfig: SpinWheelConfig  = {
    thousand_on_x: "0.001",
    hundred_on_x: "0.01",
    ten_on_x: "8",
    two_on_x: "35",
}
export function Body() {
    const { account } = useWallet();
    const aptosWallet = useWallet()
    const [spinConfig, setSpinConfig] = useState<SpinWheelConfig>(defaultSpinWheelConfig);
    const onConfigSubmit = async(e: React.FormEvent) => {
        e.preventDefault();
        try {
            if(!account?.address){
                throw new Error("Connect your wallet")
            }
            const spin = new MeowSpin(aptosWallet);
            await spin.set_wheel_configuration(
                spinConfig.thousand_on_x,
                spinConfig.hundred_on_x,
                spinConfig.ten_on_x,
                spinConfig.two_on_x,
            )
            toast.success("Configuration updated")
        } catch (error: any) {
            console.log(error)
            toast.error(error.message)
        }
    }
    const onTokenConfigSubmit = async(e: React.FormEvent) => {
        e.preventDefault();
        try {
            if(!account?.address){
                throw new Error("Connect your wallet")
            }
        } catch (error: any) {
            toast.error(error.message)
        }
    }
    return (
        <div className="row">
            <div className="col-md-6">
                <form className="form p-3 border rounded" onSubmit={onConfigSubmit}>
                    <h4 className="text-center text-light">Config</h4>
                    <div className="mb-3">
                        <input 
                            type="text" 
                            name="" 
                            placeholder="1000x percentage" 
                            className="form-control" 
                        />
                    </div>
                    <div className="mb-3">
                        <input 
                            type="text" 
                            name="" 
                            placeholder="100x percentage" 
                            className="form-control" 
                        />
                    </div>
                    <div className="mb-3">
                        <input 
                            type="text" 
                            name="" 
                            placeholder="10x percentage" 
                            className="form-control" 
                        />
                    </div>
                    <div className="mb-3">
                        <input 
                            type="text" 
                            name="" 
                            placeholder="2x percentage" 
                            className="form-control" 
                        />
                    </div>
                    <input 
                        type="submit" 
                        className="btn btn-success" 
                    />
                </form>
            </div>
            <div className="col-md-6">
                <form className="form p-3 border rounded" onSubmit={onTokenConfigSubmit}>
                <h4 className="text-center text-light">Token Config</h4>
                    <div className="mb-3">
                        <input 
                            type="text" 
                            name="" 
                            placeholder="Coin" 
                            className="form-control" 
                        />
                        <p className="text-white">Current value: </p>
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