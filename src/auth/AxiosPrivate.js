
import axios from 'axios';
import Cookies from 'js-cookie';

const axiosPrivate = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL

});

axiosPrivate.interceptors.request.use(
  async (config) => {
    const token = Cookies.get('accessToken');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },
  (error) => Promise.reject(error)
);

axiosPrivate.interceptors.response.use(
  response => response,
  async (error) => {
    const originalRequest = error.config;

    // Si le token a expiré et que ce n’est pas déjà une tentative de refresh
    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;

      try {
        const refreshToken = Cookies.get("refreshToken");

        // Appel au backend pour rafraîchir le token
        const response = await axios.post(
          `${process.env.NEXT_PUBLIC_API_URL}/auth/refresh`,
          {
            refreshToken,
          },
        );

        const newAccessToken = response.data.accessToken;

        // Mise à jour des cookies
        Cookies.set("accessToken", newAccessToken);

        // Mise à jour du header Authorization et retry
        originalRequest.headers.Authorization = `Bearer ${newAccessToken}`;
        return axiosPrivate(originalRequest);
      } catch (refreshError) {
        // Refresh a échoué → rediriger vers login
        Cookies.remove("accessToken");
        Cookies.remove("refreshToken");
        router.push("/login");
        return Promise.reject(refreshError);
      }
    }

    return Promise.reject(error);
  }
);

export default axiosPrivate;