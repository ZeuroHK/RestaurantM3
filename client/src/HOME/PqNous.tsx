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
            desc: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Molestias modi cum voluptatem ut! Veritatis repellat vel esse nostrum, quod provident?",
            icon: logoRapide
        },
        {
            id: 2,
            name: "Matsiro :",
            label: "Un goût de qualité",
            desc: "Lorem ipsum, dolor sit amet consectetur adipisicing elit. Minima expedita culpa beatae libero harum tenetur explicabo laboriosam magnam pariatur quidem!",
            icon: logoBon
        },
        {
            id: 3,
            name: "Madio :",
            label: "Une hygiène irréprochable",
            desc: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolor, quas est! Minima veniam hic officiis? Quos dolor ea laboriosam ipsa.",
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