import platMadaba from '../assets/images/plat1-maele-madaba-removebg-preview.png';
import logoRapide from '../assets/images/logo_rapide-modified.png';
import logoBon from '../assets/images/logo_bon-modified.png';
import logoPropre from '../assets/images/logo_propre-modified.png';

type Raison = {
    id: number;
    name: string;
    label: string;
    desc: string;
    icon: string;
}

const PqNous = () => {
    const raisons: Raison[] = [
        {
            id: 1,
            name: "Malaky :",
            label: "Un service rapide",
            desc: "Des plats servis sans attendre — chez M3, la rapidité du service est aussi au menu.",
            icon: logoRapide
        },
        {
            id: 2,
            name: "Matsiro :",
            label: "Un goût de qualité",
            desc: "Des plats savoureux et généreux — chez M3, la qualité est dans chaque assiette.",
            icon: logoBon
        },
        {
            id: 3,
            name: "Madio :",
            label: "Une hygiène irréprochable",
            desc: "Un cadre soigné et une présentation nette — chez M3, propreté et soin du service font partie de l'expérience.",
            icon: logoPropre
        }
    ];

    return (
        <div className="main_slide2">
            <div className="foodimg">
                <img src={platMadaba} alt="Riz Madaba" />
            </div>
            <div className="question">
                <div>
                    <h2>Pourquoi venir chez nous ?</h2>
                </div>
                <div>
                    {raisons.map((raison) => (
                        <div className="q-rep" key={raison.id}>
                            <div>
                                <img src={raison.icon} alt={raison.label} />
                            </div>
                            <div>
                                <h3>
                                    <span>{raison.name}</span> {raison.label}
                                </h3>
                                <p>{raison.desc}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default PqNous;