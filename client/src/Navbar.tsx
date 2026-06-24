import { useState } from 'react'
import { Link, useNavigate, useLocation } from "react-router-dom";
import { useSearch } from './assets/components/SearchContext';
import SeConnecter from './SeConnecter';
import LogoM3 from './assets/images/NewLogo M3-Photoroom.png';

const Navbar = () => {
    const [isMenuOpen, setIsMenuOpen] = useState<boolean>(false);
    const [showSearch2, setShowSearch2] = useState<boolean>(false);
    const [isAuthOpen, setIsAuthOpen] = useState<boolean>(false);

    const { searchQuery, setSearchQuery } = useSearch();
    const navigate = useNavigate();
    const { pathname } = useLocation();

    const filteredPages: string[] = ['/menus', '/boissons', '/petit-dejeuner'];

    const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
        setSearchQuery(e.target.value);
        if (e.target.value.trim() && !filteredPages.includes(pathname)) {
            navigate("/menus");
        }
    };

    return (
        <header>
            <div className="header">
                {/* NAVBAR MOBILE */}
                <div className={`headerbar ${isMenuOpen ? 'open' : ''}`}
                    style={{ right: isMenuOpen ? '0' : '-100%', transition: '0.3s' }}>
                    <div className="account">
                        <ul>
                            <Link to="/panier"><li onClick={() => setIsMenuOpen(false)}><i className="fa-solid fa-basket-shopping"></i></li></Link>
                            <div className="search" style={{ display: 'flex' }}>
                                <input type="search" placeholder="Rechercher..." autoFocus value={searchQuery} onChange={handleSearch} />
                                <i onClick={() => setIsMenuOpen(false)} className="fa-solid fa-magnifying-glass srchicon"></i>
                            </div>
                            <li onClick={() => setIsAuthOpen(true)}><i className="fa-solid fa-user"></i></li>
                        </ul>
                    </div>
                    <div className="nav">
                        <ul>
                            <Link to="/"><li onClick={() => setIsMenuOpen(false)}>ACCUEIL</li></Link>
                            <Link to="/menus"><li onClick={() => setIsMenuOpen(false)}>MENUS</li></Link>
                            <Link to="/boissons"><li onClick={() => setIsMenuOpen(false)}>BOISSONS/GLACES</li></Link>
                            <Link to="/petit-dejeuner"><li onClick={() => setIsMenuOpen(false)}>PETIT-DEJEUNER</li></Link>
                            <Link to="/contactez-nous"><li onClick={() => setIsMenuOpen(false)}>CONTACTEZ-NOUS</li></Link>
                        </ul>
                    </div>
                </div>

                {!isMenuOpen && (
                    <div className="logo">
                        <a href="/"><img src={LogoM3} alt="Logo M3" /></a>
                    </div>
                )}

                <div className="bar" onClick={() => setIsMenuOpen(!isMenuOpen)}>
                    {!isMenuOpen ? (
                        <i className="fa-solid fa-bars"></i>
                    ) : (
                        <i className="fa-solid fa-xmark" id="lacroix" style={{ display: 'block', marginLeft: '80vw' }}></i>
                    )}
                </div>

                {/* NAVBAR CLASSIQUE */}
                <div className="nav nav2">
                    <ul>
                        <Link to=""><li>ACCUEIL</li></Link>
                        <Link to="/menus"><li>MENUS</li></Link>
                        <Link to="/boissons"><li>BOISSONS/GLACES</li></Link>
                        <Link to="/petit-dejeuner"><li>PETIT-DEJEUNER</li></Link>
                        <Link to="/contactez-nous"><li>CONTACTEZ-NOUS</li></Link>
                    </ul>
                </div>

                <div className="account">
                    <ul>
                        <Link to="/panier"><li><i className="fa-solid fa-basket-shopping"></i></li></Link>
                        {!showSearch2 ? (
                            <li onClick={() => setShowSearch2(true)}>
                                <i className="fa-solid fa-magnifying-glass searchicon"></i>
                            </li>
                        ) : (
                            <div className="search" style={{ display: 'flex' }}>
                                <input type="search" placeholder="Rechercher..." autoFocus value={searchQuery} onChange={handleSearch} />
                                <i onClick={() => {
                                    setShowSearch2(false),
                                        setSearchQuery('')
                                }} className="fa-solid fa-xmark srchicon"></i>
                            </div>
                        )}
                        <li onClick={() => setIsAuthOpen(true)} ><i className="fa-solid fa-user"></i></li>
                    </ul>
                </div>

                <SeConnecter
                    isOpen={isAuthOpen}
                    onClose={() => setIsAuthOpen(false)}
                />
            </div>
        </header>
    );
};

export default Navbar;