import { useEffect, useRef } from 'react';
import videoAccueil from '../assets/images/videos/background-video.mp4';
import M3SansFond from '../assets/images/NewLogo M3-Photoroom.png';
import platAccueil from '../assets/images/plat accueil m3.png';

type AccueilProps = {
    onActionNousTrouver: () => void;
    onActionPlatspop: () => void;
}

const Accueil = ({ onActionNousTrouver, onActionPlatspop }: AccueilProps) => {
    const videoRef = useRef<HTMLVideoElement>(null);

    useEffect(() => {
        if (videoRef.current) {
            videoRef.current.playbackRate = 1.25;
        }
    }, []);

    return (
        <section className="hero">
            <video
                ref={videoRef}
                autoPlay
                muted
                loop
                playsInline
                className="bg-video"
            >
                <source src={videoAccueil} type="video/mp4" />
                Ton navigateur ne supporte pas la vidéo.
            </video>
            <div className="overlay">
                <div className="accueil">
                    <div className="main_slide">
                        <div>
                            <h1>Plusieurs cultures, <span>une seule assiette.</span> Bienvenue à <img
                                src={M3SansFond} alt="Logo M3" />!</h1>
                            <br />
                            <h6>Malaky, Matsiro, Madio !</h6>
                            <p>Niché au cœur de Nosy Be, M3 est bien plus qu'un snack :
                                c'est un lieu de vie où les saveurs du monde se retrouvent
                                dans une ambiance chaleureuse et décontractée.
                                Installez-vous en terrasse, laissez la brise de l'île vous accompagner
                                et laissez-vous tenter par nos plats aux influences variées.</p>
                            <button onClick={onActionNousTrouver} className="btn_orange">
                                Nous Trouver <i className="fa-solid fa-arrow-right-long"></i>
                            </button>
                        </div>
                        <div>
                            <img src={platAccueil} alt="Mbatsé et viande" />
                        </div>
                    </div>
                    <div className="angleDown">
                        <i onClick={onActionPlatspop} className="fa-solid fa-angle-down"></i>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Accueil;