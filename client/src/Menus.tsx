import { useState } from 'react';
import { useSearch } from './assets/components/SearchContext';

type Plat = {
    id: number;
    name: string;
    desc: string;
    price: number;
    img: string;
    tag: string;
    allergens: string[];
}

const Menus = () => {
    const [selectedPlat, setSelectedPlat] = useState<Plat | null>(null);
    const { searchQuery } = useSearch();

    const plats: Plat[] = [
        { id: 1, name: "Tartare de bœuf", desc: "Bœuf haché à la main, câpres, cornichons, jaune d'œuf coulant, condiments maison et fines herbes fraîches. Servi avec des frites croustillantes dorées.", price: 3500, img: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=800&q=80", tag: "Entrée", allergens: ["Œuf", "Moutarde", "Gluten"] },
        { id: 2, name: "Dorade grillée", desc: "Filet de dorade de ligne grillé au beurre de citron confit, vierge de tomates cerises, huile d'olive extra vierge et fleur de sel de Camargue.", price: 6250, img: "https://images.unsplash.com/photo-1519984388953-d2406bc725e1?w=800&q=80", tag: "Poisson", allergens: ["Poisson", "Lait", "Céleri"] },
        { id: 3, name: "Risotto aux champignons", desc: "Riz arborio crémeux aux champignons sauvages des forêts provençales, parmesan affiné 24 mois, truffe noire râpée et persil plat ciselé.", price: 14500, img: "https://images.unsplash.com/photo-1476124369491-e7addf5db371?w=800&q=80", tag: "Végétarien", allergens: ["Lait", "Gluten"] },
        { id: 4, name: "Agneau de Sisteron", desc: "Carré d'agneau rôti aux herbes de Provence, jus corsé au romarin, gratin dauphinois fondant et légumes de saison cueillis au marché.", price: 1500, img: "https://images.unsplash.com/photo-1529692236671-f1f6cf9683ba?w=800&q=80", tag: "Viande", allergens: ["Lait", "Moutarde"] },
        { id: 5, name: "Tarte tatin", desc: "Tarte tatin maison aux pommes caramélisées, pâte feuilletée pur beurre, servie tiède avec une quenelle de crème fraîche épaisse de Normandie.", price: 9000, img: "https://images.unsplash.com/photo-1519915028121-7d3463d20b13?w=800&q=80", tag: "Dessert", allergens: ["Gluten", "Lait", "Œuf"] },
        { id: 6, name: "Soupe de poissons", desc: "Soupe de roche maison, croûtons grillés frottés à l'ail, rouille safranée et gruyère râpé. Recette transmise depuis trois générations.", price: 7000, img: "https://images.unsplash.com/photo-1547592180-85f173990554?w=800&q=80", tag: "Entrée", allergens: ["Poisson", "Gluten", "Lait", "Œuf"] },
        { id: 7, name: "Tartare de bœuf", desc: "Bœuf haché à la main, câpres, cornichons, jaune d'œuf coulant, condiments maison et fines herbes fraîches. Servi avec des frites croustillantes dorées.", price: 3500, img: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=800&q=80", tag: "Entrée", allergens: ["Œuf", "Moutarde", "Gluten"] },
        { id: 8, name: "Dorade grillée", desc: "Filet de dorade de ligne grillé au beurre de citron confit, vierge de tomates cerises, huile d'olive extra vierge et fleur de sel de Camargue.", price: 6250, img: "https://images.unsplash.com/photo-1519984388953-d2406bc725e1?w=800&q=80", tag: "Poisson", allergens: ["Poisson", "Lait", "Céleri"] },
        { id: 9, name: "Risotto aux champignons", desc: "Riz arborio crémeux aux champignons sauvages des forêts provençales, parmesan affiné 24 mois, truffe noire râpée et persil plat ciselé.", price: 14500, img: "https://images.unsplash.com/photo-1476124369491-e7addf5db371?w=800&q=80", tag: "Végétarien", allergens: ["Lait", "Gluten"] },
        { id: 10, name: "Agneau de Sisteron", desc: "Carré d'agneau rôti aux herbes de Provence, jus corsé au romarin, gratin dauphinois fondant et légumes de saison cueillis au marché.", price: 1500, img: "https://images.unsplash.com/photo-1529692236671-f1f6cf9683ba?w=800&q=80", tag: "Viande", allergens: ["Lait", "Moutarde"] },
        { id: 11, name: "Tarte tatin", desc: "Tarte tatin maison aux pommes caramélisées, pâte feuilletée pur beurre, servie tiède avec une quenelle de crème fraîche épaisse de Normandie.", price: 9000, img: "https://images.unsplash.com/photo-1519915028121-7d3463d20b13?w=800&q=80", tag: "Dessert", allergens: ["Gluten", "Lait", "Œuf"] },
        { id: 12, name: "Pakopako", desc: "Brochettes de boeuf grillés épicés, servis avec frites, ou frite de patate douce.", price: 7000, img: "https://res.cloudinary.com/dmsujex2o/image/upload/v1779116623/item4-mshakiki_x2xeuj.jpg", tag: "Viande", allergens: ["Bœuf", "Gluten"] },
    ];

    const savorySnacks: Plat[] = [
        { id: 101, name: "Club sandwich", desc: "Triple étage de pain de mie toasté, poulet rôti tranché, bacon croustillant, tomate, laitue iceberg, mayo maison et cheddar fondu. Servi avec frites et salade.", price: 3200, img: "https://images.unsplash.com/photo-1567234669003-dce7a7a88821?w=800&q=80", tag: "Sandwich", allergens: ["Gluten", "Œuf", "Lait", "Moutarde"] },
        { id: 102, name: "Burger maison", desc: "Steak haché 180g façonné à la main, cheddar affiné, oignons caramélisés, pickles, sauce secrète et brioche toastée au beurre. Accompagné de frites maison.", price: 4800, img: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=800&q=80", tag: "Burger", allergens: ["Gluten", "Lait", "Œuf", "Moutarde"] },
        { id: 103, name: "Assiette de frites", desc: "Pommes de terre fraîches taillées à la main, frites deux fois pour un croustillant parfait. Assaisonnées à la fleur de sel et servies avec deux sauces au choix.", price: 1500, img: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=800&q=80", tag: "Accompagnement", allergens: [] },
        { id: 104, name: "Wrap poulet grillé", desc: "Tortilla de blé grillée, escalope de poulet marinée aux épices douces, salade, tomates, avocat, sauce yaourt à la menthe et piment doux. Léger et savoureux.", price: 2900, img: "https://images.unsplash.com/photo-1626700051175-6818013e1d4f?w=800&q=80", tag: "Sandwich", allergens: ["Gluten", "Lait"] },
        { id: 105, name: "Nachos fromage", desc: "Chips de maïs croustillantes gratinées au cheddar fondu, jalapeños, guacamole frais, crème fraîche et salsa maison aux tomates cerises et coriandre.", price: 2500, img: "https://images.unsplash.com/photo-1513456852971-30c0b8199d4d?w=800&q=80", tag: "À partager", allergens: ["Lait", "Gluten"] },
        { id: 106, name: "Mini pizza margherita", desc: "Base tomate maison, mozzarella fior di latte, basilic frais et filet d'huile d'olive. Pâte fine et croustillante cuite à haute température. Format individuel parfait pour un en-cas.", price: 2200, img: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=800&q=80", tag: "Pizza", allergens: ["Gluten", "Lait"] },
        { id: 107, name: "Quesadillas", desc: "Tortillas dorées farcies de fromage fondu, poulet épicé, poivrons sautés et oignons. Servies avec guacamole, crème fraîche et salsa piquante.", price: 2800, img: "https://images.unsplash.com/photo-1618040996337-56904b7850b9?w=800&q=80", tag: "À partager", allergens: ["Gluten", "Lait"] },
    ];

    const sweetSnacks: Plat[] = [
        { id: 108, name: "Crêpe Nutella banane", desc: "Crêpe fine dorée au beurre, généreusement garnie de Nutella fondant et de rondelles de banane fraîche. Saupoudrée de sucre glace et servie chaude, roulée ou pliée.", price: 2000, img: "https://images.unsplash.com/photo-1519676867240-f03562e64548?w=800&q=80", tag: "Crêpe", allergens: ["Gluten", "Lait", "Œuf"] },
        { id: 109, name: "Gaufre liégeoise", desc: "Gaufre croustillante aux perles de sucre caramélisées, moelleuse à l'intérieur. Servie avec chantilly maison et coulis de fruits rouges frais. Un incontournable de la street food belge.", price: 2200, img: "https://images.unsplash.com/photo-1562376552-0d160a2f238d?w=800&q=80", tag: "Gaufre", allergens: ["Gluten", "Lait", "Œuf"] },
        { id: 110, name: "Muffin myrtilles maison", desc: "Muffin moelleux aux myrtilles fraîches, beurre fondu et zeste de citron. Cuit chaque matin par notre pâtissier. Cœur fondant, chapeau légèrement craquant au sucre roux.", price: 1500, img: "https://images.unsplash.com/photo-1607958996333-41aef7caefaa?w=800&q=80", tag: "Pâtisserie", allergens: ["Gluten", "Lait", "Œuf"] },
        { id: 111, name: "Brownie chocolat noix", desc: "Brownie dense et fondant au chocolat noir 70%, éclats de noix torréfiées et fleur de sel. Servi tiède avec une boule de glace vanille et un filet de caramel beurre salé.", price: 2500, img: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=800&q=80", tag: "Pâtisserie", allergens: ["Gluten", "Lait", "Œuf"] },
        { id: 112, name: "Toast pain perdu caramel", desc: "Épaise tranche de brioche dorée au beurre noisette, nappée de caramel beurre salé maison et de pralin concassé. Servie tiède, réconfortante et gourmande à souhait.", price: 1800, img: "https://images.unsplash.com/photo-1484723091739-30a097e8f929?w=800&q=80", tag: "Toast sucré", allergens: ["Gluten", "Lait", "Œuf"] },
        { id: 113, name: "Churros maison", desc: "Churros frits à la minute, croustillants dehors et moelleux dedans, roulés dans le sucre cannelle. Servis avec une sauce au chocolat chaud noir ou au caramel beurre salé.", price: 2000, img: "https://images.unsplash.com/photo-1624353365286-3f8d62daad51?w=800&q=80", tag: "Friture sucrée", allergens: ["Gluten", "Lait", "Œuf"] },
        { id: 114, name: "Cheesecake fruits rouges", desc: "Part de cheesecake new-yorkais onctueux sur base biscuitée, coulis de framboises et myrtilles fraîches. Texture crémeuse et dense, légèrement acidulée. Fait maison chaque jour.", price: 3000, img: "https://images.unsplash.com/photo-1533134242443-d4fd215305ad?w=800&q=80", tag: "Pâtisserie", allergens: ["Gluten", "Lait", "Œuf"] },
    ];

    const salads: Plat[] = [
        { id: 115, name: "Salade César classique", desc: "Romaine croquante, croûtons aillés maison, parmesan en copeaux, anchois de Méditerranée et sauce César onctueuse préparée minute. Un grand classique revisité avec soin.", price: 3500, img: "https://images.unsplash.com/photo-1546793665-c74683f339c1?w=800&q=80", tag: "Classique", allergens: ["Gluten", "Lait", "Œuf", "Poisson"] },
        { id: 116, name: "Salade niçoise", desc: "Thon germon en morceaux, œufs mollets, haricots verts al dente, olives noires de Nice, tomates cerise et anchois. Vinaigrette à l'huile d'olive et moutarde de Dijon.", price: 4000, img: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=800&q=80", tag: "Terroir", allergens: ["Œuf", "Poisson", "Moutarde"] },
        { id: 117, name: "Salade chèvre chaud miel", desc: "Mesclun de jeunes pousses, crottin de chèvre gratiné sur toast, miel de lavande, noix caramélisées et betterave rôtie. Vinaigrette balsamique légère et parfumée.", price: 3800, img: "https://images.unsplash.com/photo-1540420773420-3366772f4999?w=800&q=80", tag: "Chaude", allergens: ["Gluten", "Lait"] },
        { id: 118, name: "Bowl thaï au poulet", desc: "Vermicelles de riz, poulet grillé mariné citronnelle, carottes râpées, concombre, menthe fraîche, cacahuètes grillées et sauce thaï au gingembre et sésame.", price: 4200, img: "https://images.unsplash.com/photo-1547592166-23ac45744acd?w=800&q=80", tag: "Bowl", allergens: ["Gluten", "Arachides", "Sésame"] },
        { id: 119, name: "Salade avocat crevettes", desc: "Avocat mûr en éventail, crevettes roses sautées à l'ail et au beurre citronné, roquette sauvage, tomates confites et sauce cocktail maison légèrement relevée.", price: 4500, img: "https://images.unsplash.com/photo-1505253716362-afaea1d3d1af?w=800&q=80", tag: "Mer", allergens: ["Crustacés", "Lait", "Œuf"] },
        { id: 120, name: "Salade végane du moment", desc: "Composition du jour selon l'arrivage du marché : légumes rôtis de saison, légumineuses, graines germées, herbes fraîches et vinaigrette maison sans produit animal. Fraîche et colorée.", price: 3200, img: "https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=800&q=80", tag: "Végane", allergens: [] },
        { id: 121, name: "Salade landaise", desc: "Gésiers de canard confits tièdes, magret fumé tranché, foie gras poêlé, salade frisée, pignons de pin et vinaigrette au vinaigre de Xérès. Un voyage dans le Sud-Ouest.", price: 5500, img: "https://images.unsplash.com/photo-1455619452474-d2be8b1e70cd?w=800&q=80", tag: "Terroir", allergens: ["Gluten"] },
    ];

    const filter = (list: Plat[]) => {
        const q = searchQuery.toLowerCase().trim();
        if (!q) return list;
        return list.filter(p =>
            p.name.toLowerCase().includes(q) ||
            p.desc.toLowerCase().includes(q) ||
            p.tag.toLowerCase().includes(q)
        );
    };

    const platsFiltered = filter(plats);
    const savorySnacksFiltered = filter(savorySnacks);
    const sweetSnacksFiltered = filter(sweetSnacks);
    const saladsFiltered = filter(salads);

    const handleOpenDetail = (plat: Plat) => {
        setSelectedPlat(plat);
        window.scrollTo({ top: 0 });
    };

    const handleBack = () => {
        setSelectedPlat(null);
    };

    if (selectedPlat) {
        return (
            <div className="menus-page">
                <div className="detail-view visible">
                    <button className="back-btn" onClick={handleBack}>
                        <span className="back-arrow">←</span> Retour à la carte
                    </button>
                    <div className="detail-inner">
                        <div className="detail-img">
                            <span className="badge-tag">{selectedPlat.tag}</span>
                            <img src={selectedPlat.img} alt={selectedPlat.name} />
                        </div>
                        <div className="detail-content">
                            <h2 className="detail-name">{selectedPlat.name}</h2>
                            <span className="detail-price">{selectedPlat.price} Ar</span>
                            <div className="detail-divider"></div>
                            <p className="detail-desc">{selectedPlat.desc}</p>
                            <div>
                                <p className="allergens-label">Allergènes</p>
                                <div className="allergens">
                                    {selectedPlat.allergens.length > 0
                                        ? selectedPlat.allergens.map((allergen, index) => (
                                            <span key={index} className="allergen-chip">{allergen}</span>
                                        ))
                                        : <span className="allergen-chip">Aucun allergène</span>
                                    }
                                </div>
                            </div>
                            <button>Ajouter au panier</button>
                        </div>
                    </div>
                </div>
            </div>
        );
    }

    const renderGrid = (items: Plat[]) => (
        <div className="menus-grid">
            {items.map((p) => (
                <div key={p.id} className="menu-card" onClick={() => handleOpenDetail(p)}>
                    <div className="card-img-wrap">
                        <span className="badge-tag">{p.tag}</span>
                        <img src={p.img} alt={p.name} loading="lazy" />
                    </div>
                    <div className="card-body">
                        <div className="card-top">
                            <h3 className="dish-name">{p.name}</h3>
                            <span className="dish-price">{p.price} Ar</span>
                        </div>
                        <span className="card-hint">Cliquez pour voir les détails</span>
                    </div>
                </div>
            ))}
        </div>
    );

    return (
        <div className="menus-page">

            {/* ── Section NOS MENUS ── */}
            <div className="menus-header">
                <h1>NOS <span>MENUS</span></h1>
                <div className="separator">
                    <span></span>
                    <i>✦</i>
                    <span></span>
                </div>
                <p>
                    {searchQuery.trim()
                        ? `Résultats pour « ${searchQuery} »`
                        : "Cliquez sur un plat pour découvrir les détails"
                    }
                </p>
            </div>
            {searchQuery && platsFiltered.length === 0 && (
                <p className="no-result">Aucun résultat pour "<span>{searchQuery}</span>" dans les menus.</p>
            )}
            {renderGrid(platsFiltered)}

            {/* ── Section NOS SNACKS SALÉS ── */}
            <div className="menus-header">
                <h1>NOS <span>SNACKS SALÉS</span></h1>
                <div className="separator">
                    <span></span>
                    <i>✦</i>
                    <span></span>
                </div>
                <p>
                    {searchQuery.trim()
                        ? `Résultats pour « ${searchQuery} »`
                        : "Cliquez sur un snack pour découvrir les détails"
                    }
                </p>
            </div>
            {searchQuery && savorySnacksFiltered.length === 0 && (
                <p className="no-result">Aucun résultat pour "<span>{searchQuery}</span>" dans les snacks salés.</p>
            )}
            {renderGrid(savorySnacksFiltered)}

            {/* ── Section NOS SNACKS SUCRÉS ── */}
            <div className="menus-header">
                <h1>NOS <span>SNACKS SUCRÉS</span></h1>
                <div className="separator">
                    <span></span>
                    <i>✦</i>
                    <span></span>
                </div>
                <p>
                    {searchQuery.trim()
                        ? `Résultats pour « ${searchQuery} »`
                        : "Cliquez sur un snack pour découvrir les détails"
                    }
                </p>
            </div>
            {searchQuery && sweetSnacksFiltered.length === 0 && (
                <p className="no-result">Aucun résultat pour "<span>{searchQuery}</span>" dans les snacks sucrés.</p>
            )}
            {renderGrid(sweetSnacksFiltered)}

            {/* ── Section NOS SALADES ── */}
            <div className="menus-header">
                <h1>NOS <span>SALADES</span></h1>
                <div className="separator">
                    <span></span>
                    <i>✦</i>
                    <span></span>
                </div>
                <p>
                    {searchQuery.trim()
                        ? `Résultats pour « ${searchQuery} »`
                        : "Cliquez sur une salade pour découvrir les détails"
                    }
                </p>
            </div>
            {searchQuery && saladsFiltered.length === 0 && (
                <p className="no-result">Aucun résultat pour "<span>{searchQuery}</span>" dans les salades.</p>
            )}
            {renderGrid(saladsFiltered)}

        </div>
    );
};

export default Menus;