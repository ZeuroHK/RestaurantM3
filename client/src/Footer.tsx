import SKYLogoTransp from '/sky-transparent.svg'
import SKYLogo from '/sky.svg'

export default function Footer() {
    return (
        <>
            <div className="footer">
                <div className="footer-1">
                    <div className="logo">
                        <img src={SKYLogoTransp} alt="Logo SKY" />
                    </div>
                    <div>
                        <address>
                            <p>Made by SOILIHI Kyllian - SKY Web Developer</p>
                            <br />
                            <p>Contact Information :</p>
                            <p>Email: contact@sky-webdeveloper.com</p>
                            <p>Téléphone: 06 79 42 20 01</p>
                            <p>Adresse: Rue Passot,<br /> 207 Nosy Be <br /> Madagascar</p>
                            <br />
                            <button>CGU</button>
                            <br />
                            <br />
                            <button>MENTIONS LEGALES</button>
                            <br />
                            <br />
                            <p>© 2026 M3 Restaurant. Tous droits réservés.</p>
                        </address>
                    </div>
                </div>

                <div className="footer-2">
                    <img src={SKYLogo} alt="Logo SKY" />
                    <h2>Powered by <em>SKY Web Developer</em></h2>
                </div>
            </div>
        </>
    );
}