import "./page.css";
import { FaTelegram, FaXTwitter } from "react-icons/fa6";
import Link from "next/link";
import { Logo } from "@/components/logo";
import { Vector } from "@/components/vector";
import { BUY_LINK } from "@/utils/constant"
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
    <section className="home-section">
      <div className="container">
        <div className="row">
          <div className="col-md-12 text-center">
            <h1 className="m-auto">Just a cat with few dollars on Aptos $MEOW</h1>
            <Link target="_blank" href={BUY_LINK}>
              <button className="buy-btn btn mt-3 rounded-pill">BUY $MEOW</button>
            </Link>
            <div className="text-center logo">
              <Logo />
            </div>
          </div>
        </div>
        <Vector />
      </div>
    </section>
  );
}
