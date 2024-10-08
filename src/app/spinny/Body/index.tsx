'use client'
import '@/assets/css/spinny.css'
import '@/assets/css/spinny-resp.css'
import Image from 'next/image'
import ConnectWallet from '@/app/spinny/Connect'
import Spinner from '@/app/spinny/Spinner'
import Link from 'next/link';
import { GoArrowUpRight } from "react-icons/go";
export default function Body() {
    return (
        <>
            <section className='spin-main'>
                <section className="header pt-2">
                    <div className="container">
                        <div className="row align-items-center">
                            <div className="col-2">
                                <Image src="/media/meow-spin.png"  className="logo" alt="meow-logo" height={80} width={80} />
                            </div>
                            <div className="col-10 d-flex justify-content-end">
                                <div className="menu d-flex align-items-center gap-5 me-5">
                                    <Link href="/#"><p className='fs-6 m-0'>Join Tg</p></Link>
                                    <Link href="/#"><p className='fs-6 m-0'>Follow X</p></Link>
                                    <Link href="/#"><p className='fs-6 m-0'>Buy $MEOW <GoArrowUpRight className='mb-1 fs-5' /></p></Link>
                                </div>
                                <ConnectWallet />
                            </div>
                        </div>
                    </div>
                </section>

                <section className="spinny">
                    <div className="container rounded">
                        <div className="row">
                            <div className="col-12 text-center p-0">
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
                        <div className="stickers">
                        <Image src="/media/meow-sticker.png" alt='stickers' height={65} width={319} />
                    </div>
                    </div>
                </section>
            </section>
        </>
    )
}