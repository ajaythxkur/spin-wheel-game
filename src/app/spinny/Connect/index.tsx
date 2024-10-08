'use client'
import { IoClose } from "react-icons/io5";
export default function ConnectWallet() {
    return (
        <>

            <button type="button" className='connect-btn rounded-pill' data-bs-toggle="modal" data-bs-target="#connect-wallet">Connect Wallet</button>

            <div className="modal fade" id="connect-wallet" tabIndex={-1} role="dialog" aria-labelledby="exampleModalCenterTitle" aria-hidden="true">
                <div className="modal-dialog modal-dialog-centered" role="document">
                    <div className="modal-content connect-modal">
                        <div className="modal-header text-center">
                            <h3 className="text-center w-100">Connect your wallet</h3>
                            <button type="button" className="close bg-transparent border-0" data-bs-dismiss="modal" aria-label="Close">
                                <IoClose className="fs-2"/>
                            </button>
                        </div>
                        <div className="modal-body border-0 p-0">
                            <div className="wallet-item">
                                <p className="text-light w-100 m-0">Petra</p>
                            </div>
                            <div className="wallet-item text-cener">
                                <p className="text-light w-100 m-0">Pontem</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}