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
                            <p>Email: soilihi.kyllian@gmail.com</p>
                            <p>Téléphone: 06 79 42 20 01</p>
                            <p>Adresse: 12345 Je Te Dis Pas,<br /> 207 Nosy Be <br /> Madagascar</p>
                            <h6>CGU</h6>
                            <h6>MENTIONS LEGALES</h6>
                            <br />
                            <p>© 2026 M3 Restaurant. All rights reserved.</p>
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