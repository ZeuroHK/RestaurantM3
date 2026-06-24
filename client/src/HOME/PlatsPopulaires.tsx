import samboussasImg from '../assets/images/item1-samboussas-removebg-preview.png';
import pakopakoImg from '../assets/images/item2-couscouma-removebg-preview.png';
import brochettesImg from '../assets/images/item4-mshakiki3-removebg-preview.png';

// On définit la forme d'un plat
type Plat = {
    id: number;
    titre: string;
    img: string;
    desc: string;
    styleBouton: string;
}

// On définit les props du composant
type PlatsPopulairesProps = {
    reference: React.RefObject<HTMLDivElement | null>;
}

const PlatsPopulaires = ({ reference }: PlatsPopulairesProps) => {

    const listMenus: Plat[] = [
        {
            id: 1,
            titre: "Samboussas",
            img: samboussasImg,
            desc: "Un triangle de pâte croustillante doré à souhait, garni d'une farce savoureuse épicée — parfait pour grignoter.",
            styleBouton: "btn_blanc"
        },
        {
            id: 2,
            titre: "Pakopako",
            img: pakopakoImg,
            desc: "Une galette de pain croustillante à la mie moelleuse, dorée et savoureuse — parfaite pour accompagner ou garnir à volonté.",
            styleBouton: "btn_orange"
        },
        {
            id: 3,
            titre: "Brochettes",
            img: brochettesImg,
            desc: "Des brochettes de viande grillée, parfumées et savoureuses — idéales pour un repas convivial.",
            styleBouton: "btn_blanc"
        }
    ];

    return (
        <div className="menus" ref={reference}>
            {listMenus.map((item) => (
                <div className="item" key={item.id}>
                    <div>
                        <img src={item.img} alt={item.titre} />
                    </div>
                    <h3>{item.titre}</h3>
                    <p>{item.desc}</p>
                    <button className={item.styleBouton}>Voir Menu</button>
                </div>
            ))}
        </div>
    );
};

export default PlatsPopulaires;