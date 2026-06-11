import { useState, useEffect } from "react";
import { testerConnexion } from "./api";
import logoTransparent from "./assets/images/NewLogo M3-Photoroom.png";
import terrasse from "./assets/images/vueTerasseM3.jpeg";

const NousContacter = () => {

    const recommandations: number = 95;
    const victoires: number = 956;

    const [messageBackend, setMessageBackend] = useState<string>('Chargement du message, Veuillez patienter...');

    useEffect(() => {
        testerConnexion().then(data => setMessageBackend(data.message));
    }, []);

    return (
        <div className="main_slide4">
            <div className="chef-feed">
                <h2>
                    CONTACTEZ <span style={{ color: "rgb(255, 200, 0)" }}>NOUS</span>
                </h2>
                <p>
                    Vous avez des questions, des suggestions ou souhaitez simplement discuter de notre menu ? N'hésitez pas à nous contacter !
                    Notre équipe est là pour vous aider et rendre votre expérience chez M3 inoubliable. Que ce soit pour une question sur la carte,
                    une demande spéciale ou tout autre sujet, nous sommes à votre écoute. Contactez-nous dès aujourd'hui et laissez-nous vous offrir
                    un service exceptionnel !
                    <br /><br />
                    Tèl : 01 23 45 67 89 <br />
                    Email : m_telonosybe@m-telo.com <br />
                    Facebook : <a href="https://www.facebook.com/M3" target="_blank" rel="noopener noreferrer">M3Restaurant</a>
                    <br /><br />
                    <em>Message du backend : <b style={{ color: "rgb(255, 200, 0)" }}>{messageBackend}</b></em>
                </p>
                <div className="chef-detail">
                    <div>
                        <img src={logoTransparent} alt="" />
                    </div>
                    <div>
                        <h6>M3</h6>
                        <p>Malaky, Matsiro, Madio</p>
                    </div>
                </div>
                <div className="chef-vic">
                    <div>
                        <i className="fa-solid fa-hand-peace"></i>
                        <h4>{recommandations}</h4>
                        <p>Lorem ipsum dolor sit amet consectetur.</p>
                    </div>
                    <div>
                        <i className="fa-solid fa-trophy"></i>
                        <h4>{victoires}</h4>
                        <p>Lorem ipsum dolor, sit amet consectetur adipisicing.</p>
                    </div>
                </div>
            </div>
            <div className="terrasse">
                <img src={terrasse} alt="Vue terrasse M3" />
            </div>
        </div>
    );
}

export default NousContacter;