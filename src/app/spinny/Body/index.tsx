'use client'
import '@/assets/css/spinny.css'
import Image from 'next/image'
import ConnectWallet from '@/app/spinny/Connect'
import Spinner from '@/app/spinny/Spinner'
export default function Body() {
    return (
        <>
            <section className='spin-main'>
                <section className="header pt-3">
                    <div className="container">
                        <div className="row align-items-center">
                            <div className="col-6">
                                <Image src="/media/meow-spin.png" alt="meow-logo" height={92} width={92} />
                            </div>
                            <div className="col-6 d-flex justify-content-end">
                                <ConnectWallet />
                            </div>
                        </div>
                    </div>
                </section>

                <section className="spinny">
                    <div className="container rounded">
                        <div className="row">
                            <div className="col-12 text-center">
                                <div className="text-center">
                                    <Image src="/media/spin-2.png" alt="meow-logo" className='vc-1' height={161} width={161} />
                                </div>
                                <div className="text-center">
                                    <Image src="/media/Group 9.png" alt="meow-logo" className='vc-2' height={61} width={264} />
                                </div>
                                <Spinner />

                                {/* <div className="text-center">
                                <button className='connect-btn rounded-pill btn-2'>Connect Wallet</button>
                            </div> */}
                            </div>
                        </div>
                    </div>
                </section>
            </section>
        </>
    )
}