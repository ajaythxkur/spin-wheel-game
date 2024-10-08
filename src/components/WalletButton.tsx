"use client";

import {
    useWallet,
    WalletReadyState,
    Wallet,
    isRedirectable,
    WalletName,
} from "@aptos-labs/wallet-adapter-react";
import Image from "next/image";
import React from "react";
import { IoClose } from "react-icons/io5";
import { RxExit } from "react-icons/rx";
import { BsCopy } from "react-icons/bs";
import { RiArrowDropDownLine } from "react-icons/ri";
import { useCopyToClipboard } from "usehooks-ts"
// Aptos keyless
import { toast } from "sonner";
import Link from "next/link";
import { shortenAddress } from "@/utils/shortenAddress";

export const WalletButtons = () => {
    const { wallets, connected, disconnect, isLoading, account } = useWallet();
      const [copiedText, copy] = useCopyToClipboard()
      const handleCopy = (text: string) => () => {
        copy(text)
          .then(() => {
            toast.success("Copied")
          })
          .catch(error => {
            toast.success("Failed to copy")
            console.error('Failed to copy!', error)
          })
        console.log('Copied!', { copiedText })
      }

    if (connected && account?.address) {
        return (
            <div className="connected d-flex align-center">
                <button className="connect-btn rounded-pill disconnect dropdown-toggle position-relative" data-bs-toggle="dropdown" aria-expanded="false" >{shortenAddress(account.address)}<RiArrowDropDownLine className="arrow-icon" /></button>
                <ul className="dropdown-menu p-0 rounded wallet-dd overflow-hidden">
                    <li className="px-3 py-3" onClick={handleCopy(account.address)}><BsCopy className="me-2" />Copy Address</li>
                    <li className="px-3 py-3" onClick={disconnect}><RxExit className="me-2" /> Disconnect</li>
                </ul>
            </div>
        )
    }


    if (isLoading || !wallets || !wallets[0]) {
        return <button type="button" className="connect-btn rounded">Connecting...</button>;
    }

    return <WalletList wallets={wallets as Wallet[]} />;
};

const WalletList = ({ wallets }: { wallets: Wallet[] }) => {

    return (
        <React.Fragment>
            <button type="button" className='connect-btn rounded-pill' data-bs-toggle="modal" data-bs-target="#connect-wallet">Connect Wallet</button>

            <div className="modal fade" id="connect-wallet" tabIndex={-1} role="dialog" aria-labelledby="exampleModalCenterTitle" aria-hidden="true">
                <div className="modal-dialog modal-dialog-centered" role="document">
                    <div className="modal-content connect-modal">
                        <div className="modal-header text-center">
                            <h3 className="text-center w-100">Connect Wallet</h3>
                            <button type="button" className="close bg-transparent border-0" data-bs-dismiss="modal" aria-label="Close">
                                <IoClose className="fs-2" />
                            </button>
                        </div>
                        <div className="modal-body border-0 p-0">
                            {wallets.map((wallet, index) => (
                                <WalletView wallet={wallet} key={index} />
                            ))}
                        </div>
                    </div>
                </div>
            </div>


        </React.Fragment>
    )
}

const WalletView = ({ wallet }: { wallet: Wallet }) => {
    const { connect } = useWallet();
    const isWalletReady =
        wallet.readyState === WalletReadyState.Installed ||
        wallet.readyState === WalletReadyState.Loadable;
    const mobileSupport = wallet.deeplinkProvider;

    const onWalletConnectRequest = async (walletName: WalletName) => {
        try {
            connect(walletName);
        } catch (error) {
            console.warn(error);
            window.alert("Failed to connect wallet");
        }
    };
    if (!isWalletReady && isRedirectable()) {
        if (mobileSupport) {
            return (
                <div className="wallet-item pointer" onClick={() => onWalletConnectRequest(wallet.name)}>
                    <p className="w-100 text-center m-0">
                        {wallet.name}
                    </p>
                </div>
            );
        }
        return (
            <div className="wallet-item disabled">
                <p className="w-100 text-center m-0">
                    {wallet.name} - Desktop Only
                </p>
            </div>
        );
    } else {
        return (
            <>
                <div  data-bs-dismiss="modal" className="wallet-item pointer" onClick={() => onWalletConnectRequest(wallet.name)}>
                    <p className="w-100 text-light text-start m-0">
                        {wallet.name}
                    </p>
                </div>
                {/* disabled={!isWalletReady}  */}
            </>
        );
    }
};
