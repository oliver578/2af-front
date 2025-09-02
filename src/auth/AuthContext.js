import React, { createContext, useContext, useState, useEffect, use } from 'react';
import Cookies from 'js-cookie';
import { useRouter } from 'next/router';
import axiosPrivate from './AxiosPrivate';
import axiosPublic from './AxiosPublic';

// Contexte d'authentification
const AuthContext = createContext();

export const useAuth = () => {
    return useContext(AuthContext);
};

export const AuthProvider = ({ children }) => {
    const [connectedUser, setConnectedUser] = useState(null);
    const [avatar, setAvatar] = useState("/assets/images/avatar.png");
    const [cover, setCover] = useState("/assets/images/company-cover.png");
    const [userType, setUserType] = useState("User");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const router = useRouter();

    // Fonction pour se connecter
    const login = async (username, password) => {
            const userType = await authenticate(username, password);

            // Utiliser le userType retourné pour la redirection
            if (userType === 'Candidate') {
                router.push('/candidates-dashboard/dashboard');
            } else if (userType === 'Company') {
                router.push('/company/company-dashboard');
            } else {}
    };

    const getConnectedUser = async () => {
        if (isAuthenticated()) {
            try {
                setLoading(true);
                const response = await axiosPrivate.get(userType === 'Candidate' ? 'auth/candidate' : (userType === 'Company' ? 'auth/company' : 'auth'));
                setConnectedUser(response.data);  // Simplification pour l'exemple
            } catch (error) {
                console.error('Erreur de connexion:');
            }
            finally {
                setLoading(false);
            }
        }
    }

    const getAvatar = async () => {
        try {
          const response = await axiosPrivate.get(
            `documents/${connectedUser.avatarId}/get`,
            {
              responseType: 'blob', // 👈 indispensable pour que ce soit un Blob
            }
          );
      
          if (response.data instanceof Blob) {
            const url = URL.createObjectURL(response.data);
            setAvatar(url);
          }
        } catch (error) {
          console.error('Erreur lors du chargement de l’avatar', error);
        }
      };
      const getCover = async () => {
        try {
          const response = await axiosPrivate.get(
            `documents/${connectedUser.coverId}/get`,
            {
              responseType: 'blob', // 👈 indispensable pour que ce soit un Blob
            }
          );
      
          if (response.data instanceof Blob) {
            const url = URL.createObjectURL(response.data);
            setCover(url);
          }
        } catch (error) {
          console.error('Erreur lors du chargement de la couverture', error);
        }
      }
      
    // Fonction pour s'authentifier et récupérer le token
    const authenticate = async (username, password) => {
        try {
            const response = await axiosPublic.post(`auth/login`, {
                username,
                password,
            });
            if(response.data) {
            console.log('accessToken', response.data);
            Cookies.set('accessToken', response.data);
            Cookies.set('refreshToken', response.data);

            // Décodez le token immédiatement et obtenez le type d'utilisateur
            const payload = decodeJWT(response.data);
            setUserType(payload.userType);

            // Récupérer les informations de l'utilisateur
            await getConnectedUser();

            // Retourner le type d'utilisateur pour la redirection
            return payload.userType;
            }
            else {
                setError('Identifiant ou mot de passe incorrect');
            }
        } catch (error) {
            console.error('Erreur d\'authentification:', error);
        }
    };

    // Fonction pour vérifier si l'utilisateur est connecté
    const isAuthenticated = () => {
        const token = Cookies.get('accessToken');
        if (token) {
            const payload = decodeJWT(token)
            setUserType(payload.userType)
        }
        return !!token;
    };

    // Fonction pour se déconnecter
    const logout = () => {
        Cookies.remove('accessToken');
        Cookies.remove('refreshToken');
        setConnectedUser(null);
        router.push('/');
    };

    useEffect(() => {
        getConnectedUser()
    }, [userType]);

    useEffect(() => {
        if (connectedUser?.avatarId) getAvatar()
        if (connectedUser?.coverId) getCover()
    }, [connectedUser]);

    function decodeJWT(token) {
        const parts = token.split('.');
        if (parts.length !== 3) {
            return "";
        }

        // Décoder le payload (2e partie du JWT)
        const payload = JSON.parse(atob(parts[1]));
        return payload;
    }

    return (
        <AuthContext.Provider value={{ connectedUser, avatar, cover, userType, loading, error, getConnectedUser, login, logout }}>
            {children}
        </AuthContext.Provider>
    );
};