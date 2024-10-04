import "./page.css";
import { FaXTwitter } from "react-icons/fa6";
import Link from "next/link";
import Image from "next/image";
export default function Home() {
  const socials = [
    {
      path: "https://x.com/Meowtos",
      icon: <FaXTwitter className="sc-icon" />

    }
  ]
  return (
    <section className="home-section d-flex align-items-center">
      <div className="d-flex gap-3 justify-content-between border-3 border-top border-bottom p-3 border-dark position-fixed top-0 w-100">
        {
          Array.from({ length: 12 }).map((_,i) => (
            <p className="mb-0" key={i}>Say $MEOW</p>
          ))
        }
      </div>
      <div className="container">
        <div className="row align-items-end">
          <div className="col-md-12">
            <div className="text-center">
              <h1>$MEOW</h1>
            </div>
          </div>
          <div className="col-md-4">
            <h3>
              Just a cat with few dollars on aptos $MEOW
            </h3>
          </div>
          <div className="col-md-4">
            <div className="text-center">
              <Image alt="$MEOW" height={350} width={350} className="rounded-circle" src={`https://pbs.twimg.com/profile_images/1838965904358453248/NRODN2gv_400x400.jpg`} />
              <p className="pt-3 mb-0">Powered by Aptos</p>
            </div>
          </div>
          <div className="col-md-4">
            <div className="d-flex gap-3 mb-2">
              {
                socials.map((v, i) => (
                  <Link href={v.path} key={i}>{v.icon}</Link>
                ))
              }
            </div>
            <Link target="_blank" href={`https://pump.uptos.xyz/token/0x24dc0c6bd0a98f31961589e6432a8038833128f7c802ba148172553987c379f::MEOW::MEOW`}>
              <button className="btn">BUY $MEOW</button>
            </Link>
          </div>
        </div>
      </div>
      <div className="d-flex gap-3 justify-content-between border-3 border-top border-bottom p-3 border-dark position-fixed bottom-0 w-100">
        {
          Array.from({ length: 12 }).map((_,i) => (
            <p className="mb-0" key={i}>Say $MEOW</p>
          ))
        }
      </div>
    </section>
  );
}
