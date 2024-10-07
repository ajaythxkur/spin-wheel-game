import "./page.css"
import { Body } from "./Body";

export default function Page(){
    return(
        <section className="admin-section d-flex align-items-center">
            <div className="container">
                <Body />
            </div>
        </section>
    )
}