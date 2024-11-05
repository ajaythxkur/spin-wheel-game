'use client'
import {useState} from 'react'
import Image from 'next/image'
import '@/assets/css/home.css'
import { FaTelegram, FaXTwitter } from "react-icons/fa6";
import Link from 'next/link'
import { BUY_LINK } from "@/utils/constant"
import { TG, TWITTER } from "@/utils/constant";
import { RiMenu5Fill } from "react-icons/ri";

export default function HomePage() {
    const[showMenu, setShowMenu] = useState(false)
    return (
        <>
            <section className="mw-banner">
                <div className="container p-0">
                    <div className="row mw-header align-items-center m-0">
                        <div className="col-4 col-sm-2">
                            <div className="d-flex align-items-center">
                            <Image src="/media/eye-close.webp" alt="logo" height={60} width={60} /><span className='fs-3'>$MEOW</span>
                            </div>
                        </div>
                        <div className="col-8 col-sm-7 text-center mb-menu">
                        <RiMenu5Fill className='menu-toggle' onClick={()=>setShowMenu(!showMenu)}/>
                            {/* <div className="menu d-flex gap-4 justify-content-center"> */}
                            <div className={`menu d-flex gap-4 justify-content-center ${showMenu ? 'show' : ''}`}>
                                <Link target="_blank" href={'/spin'} onClick={()=>setShowMenu(!showMenu)}>
                                    <p className='m-0'>Spin & Win</p>
                                </Link>
                                <Link target="_blank" href={'https://app.legends.trade/premarket?network=aptos'} onClick={()=>setShowMenu(!showMenu)}>
                                    <p className='m-0'>Pre-market</p>
                                </Link>
                                <Link target="_blank" href={'https://t.me/meow_sniper_bot'} onClick={()=>setShowMenu(!showMenu)}>
                                    <p className='m-0'>Meow Bot</p>
                                </Link>
                                {/* <Link href={'/#'} className='soon'> */}
                                <Link target="_blank" href={'https://fi.meowtos.xyz'} onClick={()=>setShowMenu(!showMenu)}>
                                    <p className='m-0'>Meowfi</p>
                                </Link>
                            </div>
                        </div>
                        <div className="col-4 col-sm-3 text-end mobile-hide">
                            <Link href={TG} target="_blank"><FaTelegram className='me-3 fs-4' /></Link>
                            <Link href={TWITTER} target="_blank"> <FaXTwitter className='me-3 fs-4' /></Link>
                            <Link target="_blank" href={BUY_LINK}>
                                <button className='buy-btn'>Buy Meow</button>
                            </Link>
                        </div>
                    </div>

                    <div className="main row align-items-center p-0 m-0">
                        <div className="col-12 col-sm-6 p-0">
                            <h5>MEOW MONEY</h5>
                            <h1>$MEOW</h1>
                            {/* <h6>Just a cat with few dollars on Aptos $MEOW</h6> */}
                            <p>Meow is here to revolutionize the meme coin space with a touch of feline fun! Whether you&apos;re a crypto enthusiast or just love a good meme, Meow brings together the power of community, humor, and innovation. Get ready to pounce on the next big thing in crypto with Meow — your purrfect investment!</p>
                            <div className='pt-3 d-flex gap-4 align-items-center'>
                                <Link href={BUY_LINK} target="_blank"><button className='buy-btn'>Buy Meow</button></Link>
                                <Link href={TG} target="_blank"><FaTelegram className='fs-3' /></Link>
                                <Link href={TWITTER} target="_blank"><FaXTwitter className='fs-3' /></Link>
                            </div>
                        </div>
                        <div className="col-12 col-sm-6 p-0 text-end right-col">
                            <Image src="/meow/3.png" alt="MEOW" height={120} width={200} className='right-1' />
                            <div>
                                <Image src="/meow/4.png" alt="MEOW" height={500} width={500} className='rounded right-2' />
                            </div>
                        </div>
                    </div>
                </div>

                <div className="bt-sticker-wrapper">
                    <div className="bt-sticker">
                        {
                            Array.from({ length: 12 }).map((_, i) => (
                                <Image key={i} src="/media/meow-sticker.png" alt="MEOW" height={64} width={300} className='' />
                            ))
                        }
                        {
                            Array.from({ length: 12 }).map((_, i) => (
                                <Image key={i} src="/media/meow-sticker.png" alt="MEOW" height={64} width={300} className='' />
                            ))
                        }
                    </div>
                </div>
                <div className="side-meow">
                    <Image src="/meow/5.png" alt="MEOW" height={190} width={200} className='vec1' />
                    <Image src="/meow/5.png" alt="MEOW" height={190} width={200} className='vec2' />
                    <Image src="/meow/5.png" alt="MEOW" height={190} width={200} className='vec3' />
                    <Image src="/meow/5.png" alt="MEOW" height={190} width={200} className='vec4' />
                </div>
                <div className="meme">
                    <Image src="/meow/6.png" alt="MEOW" height={190} width={200} className='meme1 rounded-circle' />
                    <Image src="/meow/7.png" alt="MEOW" height={190} width={200} className='meme2 rounded-circle' />
                    <Image src="/meow/8.png" alt="MEOW" height={190} width={200} className='meme3 rounded-circle' />
                </div>
            </section>
        </>
    )
}