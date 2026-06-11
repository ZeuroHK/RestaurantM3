import { useState } from 'react';
import { useSearch } from './assets/components/SearchContext';
import './assets/css/Menus.css';

type Breakfast = {
    id: number;
    name: string;
    desc: string;
    price: number;
    img: string;
    tag: string;
    allergens: string[];
}

const PetitDejeuner = () => {
    const [selectedBreakfast, setselectedBreakfast] = useState<Breakfast | null>(null);
    const { searchQuery } = useSearch();

    const breakfasts: Breakfast[] = [
        { id: 1, name: "Croissant au beurre", desc: "Croissant feuilleté pur beurre AOP, croustillant à l'extérieur et fondant à l'intérieur. Façonné à la main chaque matin par notre boulanger. Servi tiède avec confiture maison et beurre doux.", price: 1200, img: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=800&q=80", tag: "Viennoiserie", allergens: ["Gluten", "Lait", "Œuf"] },
        { id: 2, name: "Œufs Bénédicte", desc: "Deux œufs pochés sur muffins anglais toastés, jambon cuit fumé au bois de hêtre, sauce hollandaise maison montée au beurre clarifié et ciboulette fraîche ciselée.", price: 4500, img: "https://images.unsplash.com/photo-1608039829572-78524f79c4c7?w=800&q=80", tag: "Salé", allergens: ["Gluten", "Œuf", "Lait", "Moutarde"] }, { id: 4, name: "Pain perdu brioché", desc: "Tranches épaisses de brioche maison trempées dans une crème vanillée, dorées au beurre noisette. Servies avec compotée de fruits rouges et chantilly légère à la vanille de Madagascar.", price: 3900, img: "https://images.unsplash.com/photo-1484723091739-30a097e8f929?w=800&q=80", tag: "Sucré", allergens: ["Gluten", "Lait", "Œuf"] },
        { id: 5, name: "Plateau fromages & charcuterie", desc: "Sélection de fromages affinés de la région (tomme, chèvre, brebis), jambon de pays, saucisson sec artisanal, cornichons et pain de campagne grillé. Idéal pour partager.", price: 7200, img: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80", tag: "Salé", allergens: ["Lait", "Gluten", "Moutarde"] },
        { id: 6, name: "Pancakes moelleux", desc: "Tour de pancakes épais à la farine de blé complet, beurre fondu et sirop d'érable pur du Québec. Accompagnés de fruits frais de saison et de crème fouettée légère.", price: 3500, img: "https://images.unsplash.com/photo-1528207776546-365bb710ee93?w=800&q=80", tag: "Sucré", allergens: ["Gluten", "Lait", "Œuf"] }, { id: 10, name: "Croissant au beurre", desc: "Croissant feuilleté pur beurre AOP, croustillant à l'extérieur et fondant à l'intérieur. Façonné à la main chaque matin par notre boulanger. Servi tiède avec confiture maison et beurre doux.", price: 1200, img: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=800&q=80", tag: "Viennoiserie", allergens: ["Gluten", "Lait", "Œuf"] },
        { id: 11, name: "Œufs Bénédicte", desc: "Deux œufs pochés sur muffins anglais toastés, jambon cuit fumé au bois de hêtre, sauce hollandaise maison montée au beurre clarifié et ciboulette fraîche ciselée.", price: 4500, img: "https://images.unsplash.com/photo-1608039829572-78524f79c4c7?w=800&q=80", tag: "Salé", allergens: ["Gluten", "Œuf", "Lait", "Moutarde"] }, { id: 13, name: "Pain perdu brioché", desc: "Tranches épaisses de brioche maison trempées dans une crème vanillée, dorées au beurre noisette. Servies avec compotée de fruits rouges et chantilly légère à la vanille de Madagascar.", price: 3900, img: "https://images.unsplash.com/photo-1484723091739-30a097e8f929?w=800&q=80", tag: "Sucré", allergens: ["Gluten", "Lait", "Œuf"] },
        { id: 14, name: "Plateau fromages & charcuterie", desc: "Sélection de fromages affinés de la région (tomme, chèvre, brebis), jambon de pays, saucisson sec artisanal, cornichons et pain de campagne grillé. Idéal pour partager.", price: 7200, img: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80", tag: "Salé", allergens: ["Lait", "Gluten", "Moutarde"] },
        { id: 15, name: "Pancakes moelleux", desc: "Tour de pancakes épais à la farine de blé complet, beurre fondu et sirop d'érable pur du Québec. Accompagnés de fruits frais de saison et de crème fouettée légère.", price: 3500, img: "https://images.unsplash.com/photo-1528207776546-365bb710ee93?w=800&q=80", tag: "Sucré", allergens: ["Gluten", "Lait", "Œuf"] },
        { id: 18, name: "Jus de fruits frais", desc: "Pressé à la commande : orange sanguine et carotte, pomme-gingembre-citron, ou pastèque-menthe. Choix de trois saveurs selon l'arrivage du marché. 100% fruits, sans sucre ajouté.", price: 2000, img: "https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=800&q=80", tag: "Boisson", allergens: [] },
    ];

    const breakfastsFiltres = (() => {
        const q = searchQuery.toLowerCase().trim();
        if (!q) return breakfasts;
        return breakfasts.filter(b =>
            b.name.toLowerCase().includes(q) ||
            b.desc.toLowerCase().includes(q) ||
            b.tag.toLowerCase().includes(q)
        );
    })();

    const handleOpenDetail = (breakfast: Breakfast) => {
        setselectedBreakfast(breakfast);
        window.scrollTo({ top: 0 });
    };

    const handleBack = () => {
        setselectedBreakfast(null);
    };

    return (
        <div className="menus-page">
            <div className="menus-header">
                <h1>NOTRE <span>PETIT DÉJEUNER</span></h1>
                <div className="separator">
                    <span></span>
                    <i>✦</i>
                    <span></span>
                </div>
                <p>
                    {searchQuery.trim()
                        ? `Résultats pour « ${searchQuery} »`
                        : "Cliquez sur un article pour découvrir les détails"
                    }
                </p>
            </div>

            {!selectedBreakfast ? (
                <>
                    {searchQuery && breakfastsFiltres.length === 0 && (
                        <p className="no-result">Aucun résultat pour "<span>{searchQuery}</span>", vérifiez votre orthographe.</p>
                    )}
                    <div className="menus-grid">
                        {breakfastsFiltres.map((b) => (
                            <div key={b.id} className="menu-card breakfast" onClick={() => handleOpenDetail(b)}>
                                <div className="card-img-wrap">
                                    <span className="badge-tag">{b.tag}</span>
                                    <img src={b.img} alt={b.name} loading="lazy" />
                                </div>
                                <div className="card-body">
                                    <div className="card-top">
                                        <h3 className="dish-name">{b.name}</h3>
                                        <span className="dish-price">{b.price} Ar</span>
                                    </div>
                                    <span className="card-hint">Cliquez pour voir les détails</span>
                                </div>
                            </div>
                        ))}
                    </div>
                </>
            ) : (
                <div className="detail-view visible">
                    <button className="back-btn" onClick={handleBack}>
                        <span className="back-arrow">←</span> Retour à la carte
                    </button>
                    <div className="detail-inner">
                        <div className="detail-img">
                            <span className="badge-tag">{selectedBreakfast.tag}</span>
                            <img src={selectedBreakfast.img} alt={selectedBreakfast.name} />
                        </div>
                        <div className="detail-content breakfast">
                            <h2 className="detail-name">{selectedBreakfast.name}</h2>
                            <span className="detail-price">{selectedBreakfast.price} Ar</span>
                            <div className="detail-divider"></div>
                            <p className="detail-desc">{selectedBreakfast.desc}</p>
                            <div>
                                <p className="allergens-label">Allergènes</p>
                                <div className="allergens">
                                    {selectedBreakfast.allergens.length > 0
                                        ? selectedBreakfast.allergens.map((allergen, index) => (
                                            <span key={index} className="allergen-chip">{allergen}</span>
                                        ))
                                        : <span className="allergen-chip">Aucun allergène</span>
                                    }
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default PetitDejeuner;
