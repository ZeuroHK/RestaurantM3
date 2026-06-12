import { useState } from 'react';
import './assets/css/Menus.css';
import { useSearch } from './assets/components/SearchContext';

type Drink = {
    id: number;
    name: string;
    desc: string;
    price: number;
    img: string;
    tag: string;
    allergens: string[];
};

const Boissons = () => {
    const [selectedDrinks, setselectedDrinks] = useState<Drink | null>(null);
    const { searchQuery } = useSearch();

    const coldDrinks: Drink[] = [
        { id: 201, name: "Limonade maison", desc: "Citrons pressés à la minute, sirop de sucre de canne, eau pétillante et feuilles de menthe fraîche. Servie bien glacée avec des glaçons et une rondelle de citron.", price: 1800, img: "https://images.unsplash.com/photo-1621263764928-df1444c5e859?w=800&q=80", tag: "Sans alcool", allergens: [] },
        { id: 202, name: "Jus d'orange frais", desc: "Oranges pressées à la commande, sans sucre ajouté ni conservateur. Servi nature ou avec quelques glaçons selon votre préférence. 100% pur jus, plein de vitamines.", price: 1500, img: "https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=800&q=80", tag: "Jus frais", allergens: [] },
        { id: 204, name: "Milkshake vanille", desc: "Glace vanille de Madagascar, lait entier frais et extrait de vanille naturelle mixés en milk-shake épais et crémeux. Couronné de chantilly et de copeaux de chocolat blanc.", price: 2800, img: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=800&q=80", tag: "Milkshake", allergens: ["Lait"] },
        { id: 205, name: "Ice tea pêche", desc: "Thé noir infusé à froid, sirop de pêche blanche, jus de citron et feuilles de menthe. Sucré juste comme il faut, désaltérant et naturellement parfumé. Servi avec glaçons pilés.", price: 1600, img: "https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=800&q=80", tag: "Sans alcool", allergens: [] },
        { id: 206, name: "Eau de coco naturelle", desc: "Eau de coco pure issue de jeunes noix fraîches, légèrement sucrée et naturellement riche en électrolytes. Servie fraîche dans un verre avec glaçons et une paille.", price: 2000, img: "https://images.unsplash.com/photo-1559839914-17aae19cec71?w=800&q=80", tag: "Sans alcool", allergens: [] },
        { id: 208, name: "Lassi mangue", desc: "Boisson indienne au yaourt battu avec de la pulpe de mangue Alphonso, cardamome moulue et une pointe de safran. Onctueux, frais et légèrement épicé. Servi très frais.", price: 2300, img: "https://images.unsplash.com/photo-1527661591475-527312dd65f5?w=800&q=80", tag: "Smoothie", allergens: ["Lait"] },
        { id: 209, name: "Soda artisanal gingembre", desc: "Ginger beer maison à base de gingembre frais râpé, citron vert, sucre de canne et eau gazeuse. Pétillant et légèrement piquant, parfait pour réveiller les papilles.", price: 1900, img: "https://images.unsplash.com/photo-1558642452-9d2a7deb7f62?w=800&q=80", tag: "Sans alcool", allergens: [] },
        { id: 210, name: "Granitas", desc: "Glace pilée aux saveurs diverses, fait maison. Goûts : Ananas/Coco, Fraise/Rose, Menthe/Orange", price: 2000, img: "https://res.cloudinary.com/dmsujex2o/image/upload/f_auto,q_auto/boisson1-granita-ananascoco-removebg-preview_nv3maw", tag: "Granita", allergens: [] },
    ];

    const hotDrinks: Drink[] = [
        { id: 301, name: "Espresso", desc: "Café arabica grand cru torréfié sur place, extrait sous haute pression en 25 secondes. Robe noisette, crema veloutée, notes de chocolat noir et de fruits secs en fin de bouche.", price: 800, img: "https://images.unsplash.com/photo-1510591509098-f4fdc6d0ff04?w=800&q=80", tag: "Café", allergens: [] },
        { id: 302, name: "Cappuccino", desc: "Double espresso, lait entier chauffé à la vapeur et mousse de lait soyeuse en proportion égale. Servi dans une tasse préchauffée avec un nuage de poudre de cacao non sucré.", price: 1400, img: "https://images.unsplash.com/photo-1572442388796-11668a67e53d?w=800&q=80", tag: "Café", allergens: ["Lait"] },
        { id: 303, name: "Thé vert Matcha", desc: "Matcha de grade cérémonial du Japon, préparé au fouet traditionnel chasen avec de l'eau à 75°C. Saveur umami prononcée, légèrement amer et très aromatique. Servi avec un biscuit sablé.", price: 2000, img: "https://images.unsplash.com/photo-1536256263959-770b48d82b0a?w=800&q=80", tag: "Thé", allergens: ["Gluten"] },
        { id: 304, name: "Chocolat chaud artisanal", desc: "Chocolat noir 70% fondu au bain-marie, lait entier chaud et pointe de vanille de Madagascar. Épais, intense et réconfortant. Couronné d'une chantilly légère et de cacao en poudre.", price: 1800, img: "https://images.unsplash.com/photo-1542990253-0d0f5be5f0ed?w=800&q=80", tag: "Chocolat", allergens: ["Lait"] },
        { id: 305, name: "Latte caramel beurre salé", desc: "Espresso double allongé avec du lait vapeur micro-texturé, sirop de caramel beurre salé maison et une touche de fleur de sel sur la mousse. Doux, gourmand et légèrement salé.", price: 1900, img: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=800&q=80", tag: "Café", allergens: ["Lait"] },
        { id: 306, name: "Infusion hibiscus-gingembre", desc: "Fleurs d'hibiscus séchées, racine de gingembre frais et zeste d'orange infusés 7 minutes dans une eau frémissante. Couleur rubis intense, légèrement acidulé et réchauffant.", price: 1500, img: "https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=800&q=80", tag: "Infusion", allergens: [] },
        { id: 307, name: "Chai latte épicé", desc: "Mélange de thé noir assam, cannelle, cardamome, clous de girofle et gingembre infusés dans du lait entier chaud. Sucré au miel de lavande, servi mousseux et très aromatique.", price: 1700, img: "https://images.unsplash.com/photo-1570968915860-54d5c301fa9f?w=800&q=80", tag: "Thé", allergens: ["Lait"] },
        { id: 308, name: "Café filtre éthiopien", desc: "Café d'origine unique de la région Yirgacheffe, préparé en méthode douce V60 avec une eau filtrée à 92°C. Notes florales de jasmin, agrumes et bergamote. Servi sans sucre ni lait.", price: 1200, img: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=800&q=80", tag: "Café", allergens: [] },
        { id: 309, name: "Lait chaud à la cannelle", desc: "Lait entier bio chauffé à la vapeur, miel d'acacia, cannelle de Ceylan moulue et une pincée de muscade. Doux et réconfortant, parfait pour les matinées fraîches ou les soirées calmes.", price: 1100, img: "https://images.unsplash.com/photo-1550583724-b2692b85b150?w=800&q=80", tag: "Sans caféine", allergens: ["Lait"] },
    ];

    const beers: Drink[] = [
        { id: 401, name: "Three Horses", desc: "Bière blonde malgache légère et rafraîchissante, brassée localement depuis des décennies. Légèrement maltée avec une amertume douce et une finale propre. La bière emblématique de Madagascar.", price: 3500, img: "https://images.unsplash.com/photo-1608270586620-248524c67de9?w=800&q=80", tag: "Blonde", allergens: ["Gluten"] },
        { id: 402, name: "Skol", desc: "Bière blonde internationale au goût équilibré et fruité. Légère en bouche, peu amère, idéale pour accompagner un repas. Servie bien fraîche dans un verre givré.", price: 3000, img: "https://images.unsplash.com/photo-1535958636474-b021ee887b13?w=800&q=80", tag: "Blonde", allergens: ["Gluten"] },
        { id: 403, name: "Bière artisanale ambrée", desc: "Brassée en petite quantité par un artisan local, cette ambrée aux notes de caramel et de pain grillé offre une belle rondeur en bouche. Amertume modérée et finale persistante.", price: 5500, img: "https://images.unsplash.com/photo-1600788886242-5c96aabe3757?w=800&q=80", tag: "Ambrée", allergens: ["Gluten"] },
        { id: 404, name: "Bière artisanale blanche", desc: "Bière de blé trouble aux arômes d'orange, de coriandre et de levure. Fraîche et légèrement acidulée, elle se boit sans modération par temps chaud. Servie avec un quartier de citron.", price: 5000, img: "https://images.unsplash.com/photo-1566633806327-68e152aaf26d?w=800&q=80", tag: "Blanche", allergens: ["Gluten"] },
        { id: 405, name: "Stout maison", desc: "Bière noire intense aux arômes de café, de chocolat amer et de mélasse. Corps plein et crémeux, mousse serrée et persistante. Un voyage gustatif pour les amateurs de bières de caractère.", price: 6000, img: "https://images.unsplash.com/photo-1590431815892-79f5e96ae2bc?w=800&q=80", tag: "Brune", allergens: ["Gluten"] },
        { id: 406, name: "IPA tropicale", desc: "India Pale Ale aux houblons tropicaux, notes d'ananas, mangue et fruit de la passion. Amertume prononcée équilibrée par un fond malté doux. Pour les palais aventureux.", price: 6500, img: "https://images.unsplash.com/photo-1559526324-593bc073d938?w=800&q=80", tag: "IPA", allergens: ["Gluten"] },
        { id: 407, name: "Shandy maison", desc: "Mélange maison de bière blonde et de limonade artisanale citronnée. Léger, pétillant et désaltérant. Idéal pour ceux qui préfèrent une boisson peu alcoolisée et rafraîchissante.", price: 3200, img: "https://images.unsplash.com/photo-1571613316887-6f8d5cbf7ef7?w=800&q=80", tag: "Panaché", allergens: ["Gluten"] },
    ];

    const iceCream: Drink[] = [
        { id: 501, name: "Coupe vanille caramel", desc: "Deux boules de glace vanille de Madagascar nappées d'un caramel beurre salé maison chaud, éclats de praline et chantilly légère. Un classique indémodable à la française.", price: 3500, img: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=800&q=80", tag: "Coupe", allergens: ["Lait", "Œuf"] },
        { id: 502, name: "Sundae chocolat intense", desc: "Boules de glace chocolat noir 70% et praliné, sauce chaude au chocolat fondant, chantilly maison et copeaux de chocolat. Pour les vrais amateurs de cacao.", price: 4000, img: "https://images.unsplash.com/photo-1501443762994-82bd5dace89a?w=800&q=80", tag: "Sundae", allergens: ["Lait", "Œuf", "Gluten"] },
        { id: 503, name: "Sorbet trio de fruits", desc: "Trio de sorbets maison : mangue Alphonso, passion-citron vert et framboise. Sans lactose, fruités et intenses. Servis dans une coupe givrée avec des zestes frais.", price: 3800, img: "https://images.unsplash.com/photo-1488900128323-21503983a07e?w=800&q=80", tag: "Sorbet", allergens: [] },
        { id: 504, name: "Banana split", desc: "Banane fraîche fendue, trois boules de glace vanille, fraise et chocolat, sauce chaude au chocolat, chantilly, cerises confites et amandes effilées toastées. Le grand classique américain.", price: 5000, img: "https://images.unsplash.com/photo-1570197788417-0e82375c9371?w=800&q=80", tag: "Coupe", allergens: ["Lait", "Œuf", "Gluten"] },
        { id: 505, name: "Glace coco-ananas", desc: "Glace artisanale à la noix de coco fraîche et à l'ananas Victoria, avec des éclats de noix de coco grillée. Exotique, onctueux et naturellement parfumé. Rappelle les plages de l'île.", price: 3200, img: "https://images.unsplash.com/photo-1497034825429-c343d7c6a68f?w=800&q=80", tag: "Glace", allergens: ["Lait"] },
        { id: 506, name: "Affogato maison", desc: "Une boule de glace vanille noyée dans un double espresso brûlant tiré à la minute. L'alliance parfaite du chaud et du froid, du sucré et de l'amer. Simple, élégant, inoubliable.", price: 3000, img: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=800&q=80", tag: "Café glacé", allergens: ["Lait", "Œuf"] },
        { id: 507, name: "Coupe fraise chantilly", desc: "Boules de glace fraise des bois et yaourt grec, coulis de fraises fraîches maison, chantilly vanillée et brisures de meringue croquante. Léger, fruité et gourmand à la fois.", price: 3600, img: "https://images.unsplash.com/photo-1551024506-0bccd828d307?w=800&q=80", tag: "Coupe", allergens: ["Lait", "Œuf"] },
    ];

    const filter = (list: Drink[]) => {
        const q = searchQuery.toLowerCase().trim();
        if (!q) return list;
        return list.filter(d =>
            d.name.toLowerCase().includes(q) ||
            d.desc.toLowerCase().includes(q) ||
            d.tag.toLowerCase().includes(q)
        );
    };

    const coldDrinksFiltered = filter(coldDrinks);
    const hotDrinksFiltered = filter(hotDrinks);
    const beersFiltered = filter(beers);
    const iceCreamFiltered = filter(iceCream);

    const handleOpenDetail = (drink: Drink) => {
        setselectedDrinks(drink);
        window.scrollTo({ top: 0 });
    };

    const handleBack = () => {
        setselectedDrinks(null);
    };

    if (selectedDrinks) {
        return (
            <div className="menus-page">
                <div className="detail-view visible">
                    <button className="back-btn" onClick={handleBack}>
                        <span className="back-arrow">←</span> Retour à la carte
                    </button>
                    <div className="detail-inner">
                        <div className="detail-img">
                            <span className="badge-tag">{selectedDrinks.tag}</span>
                            <img src={selectedDrinks.img} alt={selectedDrinks.name} />
                        </div>
                        <div className="detail-content boissons">
                            <h2 className="detail-name">{selectedDrinks.name}</h2>
                            <span className="detail-price">{selectedDrinks.price} Ar</span>
                            <div className="detail-divider"></div>
                            <p className="detail-desc">{selectedDrinks.desc}</p>
                            <div>
                                <p className="allergens-label">Allergènes</p>
                                <div className="allergens">
                                    {selectedDrinks.allergens.length > 0
                                        ? selectedDrinks.allergens.map((allergen, index) => (
                                            <span key={index} className="allergen-chip">{allergen}</span>
                                        ))
                                        : <span className="allergen-chip">Aucun allergène</span>
                                    }
                                </div>
                                <button>Ajouter au panier</button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        );
    }

    const renderGrid = (items: Drink[], extraClass?: string) => (
        <div className="menus-grid">
            {items.map((d) => (
                <div key={d.id} className={`menu-card ${extraClass ?? ''}`} onClick={() => handleOpenDetail(d)}>
                    <div className="card-img-wrap">
                        <span className="badge-tag">{d.tag}</span>
                        <img src={d.img} alt={d.name} loading="lazy" />
                    </div>
                    <div className="card-body">
                        <div className="card-top">
                            <h3 className="dish-name">{d.name}</h3>
                            <span className="dish-price">{d.price} Ar</span>
                        </div>
                        <span className="card-hint">Cliquez pour voir les détails</span>
                    </div>
                </div>
            ))}
        </div>
    );

    return (
        <div className="menus-page">

            {/* ── Section NOS BOISSONS FRAÎCHES ── */}
            <div className="menus-header">
                <h1>NOS <span>BOISSONS FRAÎCHES</span></h1>
                <div className="separator">
                    <span></span>
                    <i>✦</i>
                    <span></span>
                </div>
                <p>
                    {searchQuery.trim()
                        ? `Résultats pour « ${searchQuery} »`
                        : "Cliquez sur une boisson pour découvrir les détails"
                    }
                </p>
            </div>
            {searchQuery && coldDrinksFiltered.length === 0 && (
                <p className="no-result">Aucun résultat pour "<span>{searchQuery}</span>" dans les boissons fraîches.</p>
            )}
            {renderGrid(coldDrinksFiltered, 'boissons')}

            {/* ── Section NOS BOISSONS CHAUDES ── */}
            <div className="menus-header">
                <h1>NOS <span>BOISSONS CHAUDES</span></h1>
                <div className="separator">
                    <span></span>
                    <i>✦</i>
                    <span></span>
                </div>
            </div>
            {searchQuery && hotDrinksFiltered.length === 0 && (
                <p className="no-result">Aucun résultat pour "<span>{searchQuery}</span>" dans les boissons chaudes.</p>
            )}
            {renderGrid(hotDrinksFiltered, 'breakfast')}

            {/* ── Section NOS BIÈRES ── */}
            <div className="menus-header">
                <h1>NOS <span>BIÈRES</span></h1>
                <div className="separator">
                    <span></span>
                    <i>✦</i>
                    <span></span>
                </div>
            </div>
            {searchQuery && beersFiltered.length === 0 && (
                <p className="no-result">Aucun résultat pour "<span>{searchQuery}</span>" dans les bières.</p>
            )}
            {renderGrid(beersFiltered, 'boissons')}

            {/* ── Section NOS GLACES ── */}
            <div className="menus-header">
                <h1>NOS <span>GLACES</span></h1>
                <div className="separator">
                    <span></span>
                    <i>✦</i>
                    <span></span>
                </div>
            </div>
            {searchQuery && iceCreamFiltered.length === 0 && (
                <p className="no-result">Aucun résultat pour "<span>{searchQuery}</span>" dans les glaces.</p>
            )}
            {renderGrid(iceCreamFiltered, 'breakfast')}

        </div>
    );
};

export default Boissons;

