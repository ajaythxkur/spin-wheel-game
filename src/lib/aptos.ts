import { Aptos, AptosConfig, NetworkToNetworkName } from "@aptos-labs/ts-sdk";
import { ABI, NETWORK } from "../utils/env"
import { WalletContextState } from "@aptos-labs/wallet-adapter-react";

export const UPPER_BOUND_LIMIT = 10000;

export class MeowSpin {
    aptos: Aptos;
    wallet: WalletContextState;

    constructor(wallet: WalletContextState){
        const aptosConfig = new AptosConfig({ network: NetworkToNetworkName[NETWORK] });
        this.aptos = new Aptos(aptosConfig);
        this.wallet = wallet;
    }

    async set_wheel_configuration(
        thousand_x_on: string, 
        hundered_x_on: string,
        ten_x_on: string,
        two_x_on: string,
    ) {
        console.log(this.wallet.account?.address)
        const response = await this.wallet.signAndSubmitTransaction({
            sender: this.wallet.account?.address,
            data: {
                function: `${ABI}::meow_spin::set_wheel_configuration`,
                typeArguments: [],
                functionArguments: [thousand_x_on, hundered_x_on, ten_x_on, two_x_on]
            }
        });
        console.log(response)
        await this.aptos.waitForTransaction({ transactionHash: response.hash });
    }

    async set_coin_configuration(
        coin: string,
    ) {
        const response = await this.wallet.signAndSubmitTransaction({
            sender: this.wallet.account?.address,
            data: {
                function: `${ABI}::meow_spin::set_coin_configuration`,
                typeArguments: [coin],
                functionArguments: []
            }
        });
        await this.aptos.waitForTransaction({ transactionHash: response.hash });
    }

    async deposit_funds(
        coin: string,
        amount: string,
    ) {
        const response = await this.wallet.signAndSubmitTransaction({
            sender: this.wallet.account?.address,
            data: {
                function: `${ABI}::meow_spin::deposit_funds`,
                typeArguments: [coin],
                functionArguments: [amount]
            }
        });
        await this.aptos.waitForTransaction({ transactionHash: response.hash });
    }

    async withdraw_funds(
        coin: string,
        amount: string,
    ) {
        const response = await this.wallet.signAndSubmitTransaction({
            sender: this.wallet.account?.address,
            data: {
                function: `${ABI}::meow_spin::withdraw_funds`,
                typeArguments: [coin],
                functionArguments: [amount]
            }
        });
        await this.aptos.waitForTransaction({ transactionHash: response.hash });
    }

    async spin_wheel(
        coin: string,
    ) {
        const response = await this.wallet.signAndSubmitTransaction({
            sender: this.wallet.account?.address,
            data: {
                function: `${ABI}::meow_spin::spin_wheel`,
                typeArguments: [coin],
                functionArguments: []
            }
        });
        await this.aptos.waitForTransaction({ transactionHash: response.hash });
    }

    async claim_winnings(
        coin: string,
        object_address: string,
    ) {
        const response = await this.wallet.signAndSubmitTransaction({
            sender: this.wallet.account?.address,
            data: {
                function: `${ABI}::meow_spin::claim_winnings`,
                typeArguments: [coin],
                functionArguments: [object_address]
            }
        });
        await this.aptos.waitForTransaction({ transactionHash: response.hash });
    }

    async get_user_wins(
        address: string,
    ) {
        const user_wins = await this.aptos.view({
            payload: {
                function: `${ABI}::meow_spin::get_user_wins`,
                typeArguments: [],
                functionArguments: [address]
            }
        });
        
    }

    async get_configuration() {
        const configuration = await this.aptos.view({
            payload: {
                function: `${ABI}::meow_spin::get_configuration`,
                typeArguments: [],
                functionArguments: []
            }
        });

    }

    async get_claim_details(
        object_address: string,
    ) {
        const claim_details = await this.aptos.view({
            payload: {
                function: `${ABI}::meow_spin::get_claim_details`,
                typeArguments: [],
                functionArguments: [object_address]
            }
        });
        
    }

    async get_coin_balance(
        coin: string,
        address: string,
    ) {
        const coin_balance = await this.aptos.view({
            payload: {
                function: `${ABI}::meow_spin::get_coin_balance`,
                typeArguments: [coin],
                functionArguments: [address]
            }
        });

    }
    
}