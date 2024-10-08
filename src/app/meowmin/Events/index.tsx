"use client"
import { ABI } from "@/utils/env";
import { getAptosConfig } from "@/utils/getAptosConfig"
import { useCallback, useEffect, useState } from "react";
const aptos = getAptosConfig();
type SpinEvent = { 
    claim_object: string;
    win_amount: string;
    win_multiplier: string;
}
export function Events() {
    const [events, setEvents] = useState<SpinEvent[]>([])
    useEffect(()=>{
        async function getEvents(){
            try {
                const events = await aptos.getModuleEventsByEventType({
                    eventType: `${ABI}::meow_spin::SpinEvent`,
                    // options: {
                    //     orderBy: 
                    // }
                });
                const data: SpinEvent[] = events.map((event)=>{
                    return event.data
                })
                console.log({events: data})
                setEvents(data.reverse())
            } catch (error) {
                console.error(error)
            }
        }
        getEvents()
    },[])
    return (
        <table className="table">
            <thead>
                <tr>
                    <th>Obj</th>
                    <th>Win Amount</th>
                    <th>Win By</th>
                </tr>
            </thead>
            <tbody>
                {
                    events.map((event, index)=>(
                        <tr key={index}>
                            <td>{event.claim_object}</td>
                            <td>{event.win_amount}</td>
                            <td>{event.win_multiplier}</td>
                        </tr>
                    ))
                }
            </tbody>
        </table>
    )
}