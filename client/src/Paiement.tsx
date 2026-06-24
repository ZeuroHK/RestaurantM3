import { useState } from 'react';
import './assets/css/Paiement.css';

type PaymentMethod = 'card' | 'mvola' | 'orange' | 'cash';

const Paiement = () => {
    const [method, setMethod] = useState<PaymentMethod>('card');
    const [confirmed, setConfirmed] = useState(false);

    const [cardHolder, setCardHolder] = useState('');
    const [cardNumber, setCardNumber] = useState('');
    const [expiry, setExpiry] = useState('');
    const [cvv, setCvv] = useState('');
    const [mobileNumber, setMobileNumber] = useState('');
    const [address, setAddress] = useState('');
    const [city, setCity] = useState('');
    const [postal, setPostal] = useState('');

    const ORDER_ITEMS = [
        { name: "Tartare de bœuf", qty: 1, price: 3500 },
        { name: "Risotto champignons", qty: 2, price: 14500 },
        { name: "Cappuccino", qty: 1, price: 1400 },
        { name: "Tarte tatin", qty: 1, price: 9000 },
    ];
    const SERVICE_FEE = 500;
    const subtotal = ORDER_ITEMS.reduce((sum, item) => sum + item.price * item.qty, 0);
    const total = subtotal + SERVICE_FEE;

    const fmt = (n: number) => n.toLocaleString('fr-FR') + ' Ar';

    const formatCardNumber = (value: string) => {
        const digits = value.replace(/\D/g, '').substring(0, 16);
        return digits.replace(/(.{4})/g, '$1  ').trim();
    };

    const formatExpiry = (value: string) => {
        const digits = value.replace(/\D/g, '').substring(0, 4);
        return digits.length >= 2 ? digits.slice(0, 2) + '/' + digits.slice(2) : digits;
    };

    if (confirmed) {
        window.scrollTo({ top: 0 });
        return (
            <div className="paiement-page">
                <div className="success-screen">
                    <div className="success-icon">
                        <i className="fa-solid fa-check"></i>
                    </div>
                    <h2 className="success-title">Commande confirmée !</h2>
                    <p className="success-sub">
                        Votre paiement de {fmt(total)} a été accepté.<br />
                        Vous recevrez une confirmation par e-mail.
                    </p>
                    <p className="success-ref">
                        N° commande : <span>#M3-20241</span>
                    </p>
                    <button className="success-btn" onClick={() => window.location.href = '/'}>
                        Retour à l'accueil
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="paiement-page">
            <div className="paiement-header">
                <h1>PAIEMENT <span>SÉCURISÉ</span></h1>
                <div className="separator">
                    <span></span>
                    <i>✦</i>
                    <span></span>
                </div>
                <p>Choisissez votre méthode de paiement</p>
            </div>

            <div className="paiement-grid">

                {/* ── Colonne gauche ── */}
                <div className="paiement-left">

                    {/* Méthode de paiement */}
                    <div className="pay-card">
                        <p className="pay-section-label">
                            <i className="fa-solid fa-credit-card"></i> Méthode de paiement
                        </p>

                        <div className="method-grid">
                            {([
                                { key: 'card', icon: 'fa-credit-card', label: 'Carte bancaire' },
                                { key: 'mvola', icon: 'fa-mobile-screen', label: 'MVola' },
                                { key: 'orange', icon: 'fa-mobile-screen', label: 'Orange Money' },
                                { key: 'cash', icon: 'fa-money-bill-wave', label: 'Espèces' },
                            ] as { key: PaymentMethod; icon: string; label: string }[]).map(m => (
                                <button
                                    key={m.key}
                                    className={`method-btn ${method === m.key ? 'active' : ''}`}
                                    onClick={() => setMethod(m.key)}
                                >
                                    <i className={`fa-solid ${m.icon}`}></i>
                                    <span>{m.label}</span>
                                </button>
                            ))}
                        </div>

                        {method === 'card' && (
                            <div className="pay-form">
                                <div className="field">
                                    <label htmlFor="card-holder">Titulaire de la carte</label>
                                    <input
                                        id="card-holder"
                                        type="text"
                                        placeholder="Jean Rakoto"
                                        value={cardHolder}
                                        onChange={e => setCardHolder(e.target.value)}
                                    />
                                </div>
                                <div className="field">
                                    <label htmlFor="card-number">Numéro de carte</label>
                                    <input
                                        id="card-number"
                                        type="text"
                                        className="card-num"
                                        placeholder="1234  5678  9012  3456"
                                        value={cardNumber}
                                        onChange={e => setCardNumber(formatCardNumber(e.target.value))}
                                    />
                                </div>
                                <div className="row2">
                                    <div className="field">
                                        <label htmlFor="expiry">Expiration</label>
                                        <input
                                            id="expiry"
                                            type="text"
                                            placeholder="MM/AA"
                                            value={expiry}
                                            onChange={e => setExpiry(formatExpiry(e.target.value))}
                                        />
                                    </div>
                                    <div className="field">
                                        <label htmlFor="cvv">CVV</label>
                                        <input
                                            id="cvv"
                                            type="password"
                                            placeholder="•••"
                                            maxLength={3}
                                            value={cvv}
                                            onChange={e => setCvv(e.target.value)}
                                        />
                                    </div>
                                </div>
                            </div>
                        )}

                        {(method === 'mvola' || method === 'orange') && (
                            <div className="pay-form">
                                <div className="field">
                                    <label htmlFor="mobile">
                                        Numéro {method === 'mvola' ? 'MVola' : 'Orange Money'}
                                    </label>
                                    <input
                                        id="mobile"
                                        type="tel"
                                        placeholder={method === 'mvola' ? '034 XX XXX XX' : '032 XX XXX XX'}
                                        value={mobileNumber}
                                        onChange={e => setMobileNumber(e.target.value)}
                                    />
                                </div>
                                <p className="pay-hint">
                                    Vous recevrez une demande de confirmation par SMS sur ce numéro.
                                </p>
                            </div>
                        )}

                        {method === 'cash' && (
                            <div className="pay-form">
                                <p className="pay-hint">
                                    Vous réglez en espèces à la livraison ou sur place.<br />
                                    Veuillez préparer le montant exact si possible.
                                </p>
                            </div>
                        )}
                    </div>

                    {/* Livraison */}
                    <div className="pay-card">
                        <p className="pay-section-label">
                            <i className="fa-solid fa-location-dot"></i> Livraison
                        </p>
                        <div className="field">
                            <label htmlFor="address">Adresse</label>
                            <input
                                id="address"
                                type="text"
                                placeholder="Rue Andrianary Ratianarivo, Antananarivo"
                                value={address}
                                onChange={e => setAddress(e.target.value)}
                            />
                        </div>
                        <div className="row2">
                            <div className="field">
                                <label htmlFor="city">Ville</label>
                                <input
                                    id="city"
                                    type="text"
                                    placeholder="Antananarivo"
                                    value={city}
                                    onChange={e => setCity(e.target.value)}
                                />
                            </div>
                            <div className="field">
                                <label htmlFor="postal">Code postal</label>
                                <input
                                    id="postal"
                                    type="text"
                                    placeholder="101"
                                    value={postal}
                                    onChange={e => setPostal(e.target.value)}
                                />
                            </div>
                        </div>
                    </div>
                </div>

                {/* ── Colonne droite : récapitulatif ── */}
                <div className="pay-card pay-summary">
                    <p className="pay-section-label">
                        <i className="fa-solid fa-receipt"></i> Récapitulatif
                    </p>

                    <div className="order-items">
                        {ORDER_ITEMS.map((item, i) => (
                            <div key={i} className="order-item">
                                <span>
                                    {item.name}
                                    <span className="badge">×{item.qty}</span>
                                </span>
                                <span>{fmt(item.price * item.qty)}</span>
                            </div>
                        ))}
                    </div>

                    <div className="summary-divider"></div>

                    <div className="summary-row">
                        <span>Sous-total</span>
                        <span>{fmt(subtotal)}</span>
                    </div>
                    <div className="summary-row">
                        <span>Frais de service</span>
                        <span>{fmt(SERVICE_FEE)}</span>
                    </div>
                    <div className="summary-row">
                        <span>Livraison</span>
                        <span className="free">Gratuite</span>
                    </div>

                    <div className="summary-total">
                        <span>Total</span>
                        <span>{fmt(total)}</span>
                    </div>

                    <button className="pay-btn" onClick={() => setConfirmed(true)}>
                        <i className="fa-solid fa-lock"></i> Payer {fmt(total)}
                    </button>

                    <p className="secure-note">
                        <i className="fa-solid fa-shield-halved"></i> Paiement sécurisé
                    </p>
                </div>

            </div>
        </div>
    );
};

export default Paiement;