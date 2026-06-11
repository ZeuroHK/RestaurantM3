import Accueil from './HOME/Accueil';
import PlatsPopulaires from './HOME/PlatsPopulaires';
import PqNous from './HOME/PqNous';
import AutresPlats from './HOME/AutresPlats';
import NousTrouver from './HOME/NousTrouver';
import { useRef } from 'react';

export default function Home() {
    const sectionRef = useRef<HTMLDivElement | null>(null);
    const sectionRef2 = useRef<HTMLDivElement | null>(null);

    const scrollToSection = (ref: React.RefObject<HTMLElement | null>) => {
        ref.current?.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
    };
    return (
        <>
            <Accueil
                onActionNousTrouver={() => scrollToSection(sectionRef)}
                onActionPlatspop={() => scrollToSection(sectionRef2)}
            />
            <PlatsPopulaires reference={sectionRef2} />
            <PqNous />
            <AutresPlats />
            <NousTrouver reference={sectionRef} />
        </>
    );
}