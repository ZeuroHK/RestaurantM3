type NousTrouverProps = {
    reference: React.RefObject<HTMLDivElement | null>;
}

export default function NousTrouver({ reference }: NousTrouverProps) {
    return (
        <div ref={reference} className="nous_trouver">
            {/* Colonne gauche — Adresse */}
            <div className="nous_trouver__adresse">
                <h2>
                    Nous <span>Trouver</span>
                </h2>
                <div>
                    <h3>Restaurant M3</h3>
                    <p>
                        Rue Gallieni,<br />
                        <p style={{ fontSize: '10px' }}>À coté de Rue Passot (Cours de Hell)</p>
                        Hell-Ville, <br />
                        207 Nosy Be, Madagascar
                    </p>
                </div>
                <div>
                    <p className="label">Horaires</p>
                    <p>
                        Lun - Dim : 07:00 - 22:00
                    </p>
                </div>
                <div>
                    <p className="label">Contact</p>
                    <p>
                        ✉️ m_telonosybe@m-telo.com
                    </p>
                </div>
            </div>
            {/* Colonne droite — Google Maps */}
            <div className="nous_trouver__map">
                <iframe
                    title="Localisation Restaurant M3"
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1061.2366448282853!2d48.27498566959408!3d-13.40650519918439!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2213c724e6d4db6b%3A0xf3fd1473b2504f65!2sM3!5e1!3m2!1sfr!2sfr!4v1775129368785!5m2!1sfr!2sfr"
                    width="100%"
                    height="100%"
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                />
            </div>
        </div>
    );
}
