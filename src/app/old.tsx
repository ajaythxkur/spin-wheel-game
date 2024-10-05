import "./page.css";
import { FaTelegram, FaXTwitter } from "react-icons/fa6";
import Link from "next/link";
import { Logo } from "@/components/logo";
export default function Home() {
  const socials = [
    {
      path: "https://x.com/Meowtos",
      icon: <FaXTwitter className="sc-icon" />
    },
    {
      path: "https://t.me/meowaptos",
      icon: <FaTelegram className="sc-icon" />
    }
  ]
  return (
    <section className="home-section d-flex align-items-center">
      <div className="marquee-wrapper border-3 border-top border-bottom p-3 border-dark position-fixed top-0 w-100">
        <div className="marquee d-flex">
          {
            Array.from({ length: 12 }).map((_, i) => (
              <p className="mb-0" key={i}>Say $MEOW</p>
            ))
          }
          {
            Array.from({ length: 12 }).map((_, i) => (
              <p className="mb-0" key={i}>Say $MEOW</p>
            ))
          }
        </div>
      </div>
      <div className="container">
        <div className="row align-items-center">
          <div className="col-md-12">
            <div className="text-center">
              <h1 className="">$MEOW</h1>
            </div>
          </div>
          <div className="col-md-4">
            <h3 className="mb-0">
              Just a cat with few dollars on Aptos $MEOW
              
            </h3>
            <p className="">Meme with culture</p>
          </div>
          <div className="col-md-4 text-center">
            <Logo />
            <p className="pt-3 mb-0">Powered by Aptos</p>
          </div>
          <div className="col-md-4 text-center">
            <div className="d-flex gap-3 mt-3 justify-content-center">
              {
                socials.map((v, i) => (
                  <Link href={v.path} key={i} target="_blank">{v.icon}</Link>
                ))
              }
            </div>
            <Link target="_blank" href={`https://pump.uptos.xyz/token/0x24dc0c6bd0a98f31961589e6432a8038833128f7c802ba148172553987c379f::MEOW::MEOW`}>
              <button className="btn mt-3">BUY $MEOW</button>
            </Link>
          </div>
        </div>
      </div>
      <div className="marquee-wrapper border-3 border-top border-bottom p-3 border-dark position-fixed bottom-0 w-100">
        <div className="marquee d-flex">
          {
            Array.from({ length: 12 }).map((_, i) => (
              <p className="mb-0" key={i}>Say $MEOW</p>
            ))
          }
          {
            Array.from({ length: 12 }).map((_, i) => (
              <p className="mb-0" key={i}>Say $MEOW</p>
            ))
          }
        </div>
      </div>
    </section>
  );
}
