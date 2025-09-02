import { useEffect } from "react";
import { useRouter } from "next/router";
import { useAuth } from "./AuthContext";

const withAuth = (WrappedComponent) => {
    return (props) => {
        const { connectedUser, getConnectedUser } = useAuth();
        const router = useRouter();

     
        useEffect(() => {
            const timer = setTimeout(() => {
                checkAuthentication();
            }, 1000); // ⏱️ 1 seconde d'attente

            return () => clearTimeout(timer); // Nettoyage si le composant se démonte
        }, [connectedUser]);

        const checkAuthentication = async () => {
            if (!connectedUser) {
                router.push("/login");
            }
        };

        if (!connectedUser) return <p>Chargement...</p>;

        return connectedUser ? <WrappedComponent {...props} /> : null;
    };
};

export default withAuth;
