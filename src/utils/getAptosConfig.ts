import { Aptos, AptosConfig, NetworkToNetworkName } from "@aptos-labs/ts-sdk";
import { NETWORK } from "./env";
export function getAptosConfig() {
    const aptosConfig = new AptosConfig({ network: NetworkToNetworkName[NETWORK] });
    return new Aptos(aptosConfig);
}