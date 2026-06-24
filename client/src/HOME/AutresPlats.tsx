import AllocoPoulet from '../assets/images/plat2-alloco-poulet-removebg-preview.png';
import SamboussViande from '../assets/images/plat6-samboussaviande-removebg-preview.png';
import GrAnanasCoco from '../assets/images/boisson1-granita-ananascoco-removebg-preview.png';
import NemsPoulet from '../assets/images/plat4-nems-removebg-preview.png';

type Plat = {
  id: number;
  name: string;
  price: string;
  desc: string;
  img: string;
}

const plats: Plat[] = [
  { id: 1, name: "Bananes Plantains - Poulet", price: "14 025.00 Ar", desc: "Un triangle de pâte croustillante doré à souhait, garni d'une farce savoureuse épicée — parfait pour grignoter.", img: AllocoPoulet },
  { id: 2, name: "Samboussa - Viande", price: "1 300.00 Ar", desc: "Un met croustillant fourré à la viande hachée ! Prix à l'unité.", img: SamboussViande },
  { id: 3, name: "Granite - Ananas Coco", price: "3 000.00 Ar", desc: "Un sorbet granuleux et rafraîchissant, préparé à base de jus de fruits glacé — idéal pour se désaltérer sous le soleil de Nosy Be.", img: GrAnanasCoco },
  { id: 4, name: "Nem - Poulet", price: "1 500.00 Ar", desc: "Un roulé croustillant, au poulet et légumes ! Prix à l'unité.", img: NemsPoulet },
];

const AutresPlats = () => {
  return (
    <div className="main_slide3">
      <div className="fav-head">
        <h3>Parmi Les Plus <span>Appréciés</span></h3>
        <p>"Des plats savoureux et généreux, parmi les plus appréciés de Nosy Be.Des plats savoureux et généreux, parmi les plus appréciés de Nosy Be.</p>
      </div>
      <div className="fav-menus">
        {plats.map(dish => (
          <div className="item" key={dish.id}>
            <div>
              <img src={dish.img} alt={dish.name} />
            </div>
            <h3>{dish.name}</h3>
            <p>{dish.desc}</p>
            <p className="fav-prix">{dish.price}</p>
          </div>
        ))}
      </div>
      <div className="design"></div>
    </div>
  );
};

export default AutresPlats;