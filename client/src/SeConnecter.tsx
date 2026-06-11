import { useEffect, useState } from 'react';
import './assets/css/SeConnecter.css';

type SeConnecterProps = {
    isOpen: boolean;
    onClose: () => void;
}

export default function SeConnecter({ isOpen, onClose }: SeConnecterProps) {
    const [tab, setTab] = useState<'login' | 'signup'>('login');

    useEffect(() => {
        document.body.style.overflow = isOpen ? 'hidden' : '';
        return () => { document.body.style.overflow = ''; };
    }, [isOpen]);

    if (!isOpen) return null;

    return (
        <div
            className="auth-overlay"
            onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
            aria-modal="true"
            role="dialog"
        >
            <div className={`auth-modal auth-modal--${tab}`}>
                <button className="auth-close" onClick={onClose} aria-label="Fermer">✕</button>
                <div className="auth-tabs">
                    <button
                        className={`auth-tab ${tab === 'login' ? 'active' : ''}`}
                        onClick={() => setTab('login')}
                    >
                        Connexion
                    </button>
                    <button
                        className={`auth-tab ${tab === 'signup' ? 'active' : ''}`}
                        onClick={() => setTab('signup')}
                    >
                        Inscription
                    </button>
                </div>
                {tab === 'login' && (
                    <form className="auth-form login" onSubmit={(e) => e.preventDefault()}>
                        <label htmlFor="login-email">Email</label>
                        <input id="login-email" type="email" placeholder="vous@exemple.com" autoFocus />
                        <label htmlFor="login-password">Mot de passe</label>
                        <input id="login-password" type="password" placeholder="••••••••" />
                        <button type="submit" className="auth-submit">Se connecter</button>
                        <p className="auth-footer">
                            Pas de compte ?{' '}
                            <span onClick={() => setTab('signup')}>S'inscrire</span>
                        </p>
                    </form>
                )}
                {tab === 'signup' && (
                    <form className="auth-form signup" onSubmit={(e) => e.preventDefault()}>
                        <label htmlFor="signup-name">Nom complet</label>
                        <input id="signup-name" type="text" placeholder="Jean Dupont" autoFocus />
                        <label htmlFor="signup-email">Email</label>
                        <input id="signup-email" type="email" placeholder="vous@exemple.com" />
                        <label htmlFor="signup-password">Mot de passe</label>
                        <input id="signup-password" type="password" placeholder="8 caractères minimum" />
                        <label htmlFor="signup-confirm-password">Confirmer le mot de passe</label>
                        <input id="signup-confirm-password" type="password" placeholder="8 caractères minimum" />
                        <button type="submit" className="auth-submit">Créer un compte</button>
                        <p className="auth-footer">
                            Déjà un compte ?{' '}
                            <span onClick={() => setTab('login')}>Se connecter</span>
                        </p>
                    </form>
                )}
            </div>
        </div>
    );
}