import "./page.css"
import { Body } from "./Body";
import { DepositWithdraw } from "./DepositWithdraw";
import { SpinWheel } from "./SpinWheel";
export const metadata = {
    title: "Spin - MEOW"
}
export default function Page(){
    return(
        <main className="admin-section py-4">
            <div className="container">
                <Body />
            </div>
            <div className="container">
                <div className="row mt-4">
                <DepositWithdraw />

                </div>
            </div>
            <div className="container">
                <SpinWheel />
            </div>
        </main>
    )
}