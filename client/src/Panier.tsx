import { useState } from 'react';
import './assets/css/Panier.css';
import './assets/css/style.css';
import { Link } from "react-router-dom";

type PanierItem = {
    id: number;
    name: string;
    tag: string;
    unitPrice: number;
    qty: number;
    img: string;
}

const SERVICE_FEE = 500;

const Panier = () => {
    const [items, setItems] = useState<PanierItem[]>([
        { id: 1, name: "Tartare de bœuf", tag: "Entrée", unitPrice: 3500, qty: 1, img: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=800&q=80" },
        { id: 2, name: "Risotto aux champignons", tag: "Végétarien", unitPrice: 14500, qty: 2, img: "https://images.unsplash.com/photo-1476124369491-e7addf5db371?w=800&q=80" },
        { id: 3, name: "Cappuccino", tag: "Boisson chaude", unitPrice: 1400, qty: 1, img: "https://images.unsplash.com/photo-1572442388796-11668a67e53d?w=800&q=80" },
        { id: 4, name: "Tarte tatin", tag: "Dessert", unitPrice: 9000, qty: 1, img: "https://images.unsplash.com/photo-1519915028121-7d3463d20b13?w=800&q=80" },
    ]);

    const fmt = (n: number) => n.toLocaleString('fr-FR') + ' Ar';

    const changeQty = (id: number, delta: number) => {
        setItems(prev =>
            prev.map(item =>
                item.id === id
                    ? { ...item, qty: Math.max(1, item.qty + delta) }
                    : item
            )
        );
    };

    const removeItem = (id: number) => {
        setItems(prev => prev.filter(item => item.id !== id));
    };

    const subtotal = items.reduce((sum, item) => sum + item.unitPrice * item.qty, 0);
    const total = subtotal + SERVICE_FEE;
    const itemCount = items.reduce((sum, item) => sum + item.qty, 0);

    return (
        <div className="panier-page">
            <div className="panier-header">
                <h1>VOTRE <span>COMMANDE</span></h1>
                <div className="separator">
                    <span></span>
                    <i>✦</i>
                    <span></span>
                </div>
                <p>{itemCount} article{itemCount > 1 ? 's' : ''} dans votre panier</p>
            </div>

            {items.length === 0 ? (
                <div className="panier-empty">
                    <i className="fa-solid fa-basket-shopping"></i>
                    <p>Votre panier est vide</p>
                    <span>Ajoutez des articles depuis nos menus</span>
                </div>
            ) : (
                <div className="panier-content">
                    <div className="panier-list">
                        {items.map(item => (
                            <div key={item.id} className="panier-card">
                                <img src={item.img} alt={item.name} className="panier-img" />
                                <div className="panier-info">
                                    <h3 className="panier-name">{item.name}</h3>
                                    <span className="panier-tag">{item.tag}</span>
                                    <span className="panier-unit-price">{fmt(item.unitPrice)} / unité</span>
                                </div>
                                <div className="panier-right">
                                    <div className="qty-control">
                                        <button
                                            className="qty-btn"
                                            onClick={() => changeQty(item.id, -1)}
                                            aria-label="Réduire la quantité"
                                        >−</button>
                                        <span className="qty-val">{item.qty}</span>
                                        <button
                                            className="qty-btn"
                                            onClick={() => changeQty(item.id, +1)}
                                            aria-label="Augmenter la quantité"
                                        >+</button>
                                    </div>
                                    <span className="panier-line-price">{fmt(item.unitPrice * item.qty)}</span>
                                    <button className="remove-btn" onClick={() => removeItem(item.id)}>
                                        Retirer
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="panier-summary">
                        <div className="summary-row">
                            <span>Sous-total</span>
                            <span>{fmt(subtotal)}</span>
                        </div>
                        <div className="summary-row">
                            <span>Frais de service</span>
                            <span>{fmt(SERVICE_FEE)}</span>
                        </div>
                        <div className="summary-divider"></div>
                        <div className="summary-total">
                            <span>Total</span>
                            <span>{fmt(total)}</span>
                        </div>
                        <Link to="/paiement">
                            <button className="checkout-btn">
                                <i className="fa-solid fa-check"></i> Passer la commande
                            </button>
                        </Link>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Panier;