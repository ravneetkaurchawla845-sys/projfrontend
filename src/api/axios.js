import axios from "axios";

const axiosInstance = axios.create({
    baseURL: process.env.REACT_APP_API_URL,
    withCredentials: true
});

// REQUEST INTERCEPTOR
axiosInstance.interceptors.request.use(
    (config) => {
        console.log("REQUEST:", config.url);

        const loader = document.getElementById("loader");

        if (loader) {
            loader.style.display = "block";
        }

        config.withCredentials = true;

        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

// RESPONSE INTERCEPTOR
axiosInstance.interceptors.response.use(
    (response) => {
        const loader = document.getElementById("loader");

        if (loader) {
            loader.style.display = "none";
        }

        return response;
    },

    async (error) => {
        const loader = document.getElementById("loader");

        if (loader) {
            loader.style.display = "none";
        }

        const originalRequest = error.config;

        if(!originalRequest) {
            return Promise.reject(error);
        }
        const url=originalRequest.url || "";

        const isAuthRequest=
         url.includes("/api/login") ||
         url.includes("/api/register") ||
         url.includes("/api/refresh-token");
        // url.includes("/api/logout");
        const userdata = sessionStorage.getItem("userdata");
      
        // Refresh only when an authenticated request gets 401
        if (
           // error.response &&
            error.response?.status === 401 &&
            originalRequest.requiresAuth===true &&
            !originalRequest._retry &&
              !isAuthRequest //&&
            //!originalRequest.url.includes("/api/refresh-token")
        ) 
        {
            originalRequest._retry = true;

            try {
                console.log("Access token expired");
                console.log("Trying refresh token...");

                await axiosInstance.post(
                    "/api/refresh-token",
                    {},
                   // {
                    //    withCredentials: true
                    //}
                );

                console.log("Access token refreshed");

                // Retry original request
                return axiosInstance(originalRequest);
            }
            catch (refreshError) {
                console.log("Refresh token invalid or expired");

                sessionStorage.removeItem("userdata");
                if(originalRequest.requiresAuth===true){
                    console.log("Session expired. please login again.");
                }

              
            }
              return Promise.reject(Error);
        }

        return Promise.reject(error);
    }
);

export default axiosInstance;