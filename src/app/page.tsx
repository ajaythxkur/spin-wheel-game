import "./page.css";
import { FaTelegram, FaXTwitter } from "react-icons/fa6";
import Link from "next/link";
import { Logo } from "@/components/logo";
import { Vector } from "@/components/vector";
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
    <section className="home-section d-flex align-items-end">
      <div className="container">
        <div className="row">
          <div className="col-md-12">
            <div className="text-center">
              <h1 className="w-50 m-auto mb-4">Just a cat with few dollars on Aptos $MEOW</h1>
              <Link target="_blank" href={`https://pump.uptos.xyz/token/0x24dc0c6bd0a98f31961589e6432a8038833128f7c802ba148172553987c379f::MEOW::MEOW`}>
                <button className="btn mt-3 rounded-pill">BUY $MEOW</button>
              </Link>
            </div>
            <div className="text-center">
              <Logo />
            </div>
          </div>
        </div>
      <Vector />
      </div>
    </section>
  );
}
