import React, { useState } from "react";

export default function File1() {
    const [chip, set_chip] = useState(0);

    return (
        <div className="block">
            <section>
                <header><p>Karlen Ghukasyan(CV)</p></header>
                <div className="box">
                    <h3>Անձնական տվյալներ</h3>
                    <hr />
                    <ul>
                        <li> 094944151</li>
                        <li>karlenghukasyan2004@mail.ru</li>
                        <li>18.10.2004</li>
                        <li>Արմավիրի մարզ, գյուղ Նալբանդյան</li>
                    </ul>
                </div>
                <div className="box2">
                    <h3>Իմ մասին</h3>
                    <hr />
                    <p>Սովորել եմ Էլբակյան կրթահամալիրում որպես front end
                        ծրագրավորող ։Տիրապետում եմ Html,Css,Js,React
                        լեզուներին։</p>
                </div>

                <div className="box3">
                    <h3>Հմտություններ</h3>
                    <hr />
                    <ul>
                        <li>Աշխատասիրություն</li>
                        <li>Թիմի հետ աշխատելու ունակություն</li>
                        <li></li>
                    </ul>
                </div>

                <div className="box4">
                    <h3>Կրթություն</h3>
                    <hr />
                    <p>Սովորում եմ Երևանի Պետական Համալսարանի Տնտեսագիտության և Կառավարման ֆակուլտետի Տնտեսագիտություն մասնագիտությունը</p>
                </div>
            </section>

        </div>
    )
}