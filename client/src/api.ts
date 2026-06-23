const BASE_URL = import.meta.env.VITE_API_URL;

interface TestResponse {
    message: string;
}

// api/test pour tester la connexion avec le backend
export async function testerConnexion(): Promise<TestResponse> {
    try {
        const res = await fetch(`${BASE_URL}/api/test`);

        if (!res.ok) {
            throw new Error(`Erreur serveur : ${res.status}`);
        }

        return res.json();
    } catch (error) {
        console.error('On arrive pas à joindre le backend :', error);
        throw error;
    }
}
