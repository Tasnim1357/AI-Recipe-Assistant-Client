// import axios from "axios";

// const baseURL = window.location.host.includes("localhost")
//   ? `https://bistro-nexus.5thera.com`
//   : `https://${window.location.host || window.location.hostname}`;

// const makeUrl = (endPoint) => {
//   return `${baseURL}${endPoint}`;
// };

// export default class API {
//   async get(endPoint, headers) {
//     const urlString = makeUrl(endPoint);
//     try {
//       const response = await axios.get(urlString, headers);
//       return response.data;
//     } catch (err) {
//       console.log(err);
//       return err.response?.data;
//     }
//   }

//   async post(endPoint, body, headers) {
//     const urlString = makeUrl(endPoint);
//     try {
//       const response = await axios.post(urlString, body, headers);
//       return response.data;
//     } catch (err) {
//       console.log(err);
//       return err.response?.data;
//     }
//   }

//   async update(endPoint, body, headers) {
//     const urlString = makeUrl(endPoint);
//     try {
//       const response = await axios.put(urlString, body, headers);
//       return response.data;
//     } catch (err) {
//       return err.response?.data;
//     }
//   }

//   async upsert(endPoint, body, headers) {
//     const urlString = makeUrl(endPoint);
//     try {
//       const response = await axios.patch(urlString, body, headers);
//       return response.data;
//     } catch (err) {
//       return err.response?.data;
//     }
//   }


//   async delete(endPoint, body) {
//     const urlString = makeUrl(endPoint);
//     try {
//       const response = await axios.delete(urlString, body);
//       return response;
//     } catch (err) {
//       return err.response?.data;
//     }
//   }
// }


import axios from "axios";

// const baseURL = window.location.host.includes("localhost")
//   ? "https://ai-recipe-assistant-production.up.railway.app"
//   : `https://${window.location.host || window.location.hostname}`;


const baseURL =
  "https://ai-recipe-assistant-production.up.railway.app";
/*
 * Used for CSRF and refresh requests.
 * It has no response interceptor, preventing refresh loops.
 */
const authClient = axios.create({
  baseURL,
  withCredentials: true,
});

const apiClient = axios.create({
  baseURL,
  withCredentials: true,
});

let csrfToken = null;
let csrfRequest = null;
let refreshRequest = null;

const getCsrfToken = async () => {
  if (csrfToken) {
    return csrfToken;
  }

  if (!csrfRequest) {
    csrfRequest = authClient
      .get("/api/csrf/")
      .then((response) => {
        csrfToken = response.data.csrfToken;
        return csrfToken;
      })
      .finally(() => {
        csrfRequest = null;
      });
      console.log("CSRF Token fetched:", csrfToken);
  }

  return csrfRequest;
};




/*
 * Add CSRF token to POST, PUT, PATCH and DELETE requests.
 */
apiClient.interceptors.request.use(
  async (config) => {
    const method = config.method?.toLowerCase();

    const csrfMethods = [
      "post",
      "put",
      "patch",
      "delete",
    ];

    if (csrfMethods.includes(method)) {
      const token = await getCsrfToken();

      config.headers = config.headers || {};
      config.headers["X-CSRFToken"] = token;
    }

    return config;
  },
  (error) => Promise.reject(error),
);



apiClient.interceptors.response.use(
  (response) => response,

  async (error) => {
    const originalRequest = error.config;

    if (!originalRequest) {
      return Promise.reject(error);
    }

    const requestUrl = originalRequest.url || "";

    const excludedEndpoints = [
      "/api/token/",
      "/api/token/refresh/",
      "/api/token/logout/",
      "/api/users/register/",
      "/api/csrf/",
    ];

    const isExcluded = excludedEndpoints.some(
      (endpoint) => requestUrl.includes(endpoint),
    );

    if (
      error.response?.status !== 401 ||
      originalRequest._retry ||
      isExcluded
    ) {
      return Promise.reject(error);
    }

    originalRequest._retry = true;

    try {
      if (!refreshRequest) {
        const token = await getCsrfToken();

        refreshRequest = authClient
          .post(
            "/api/token/refresh/",
            {},
            {
              headers: {
                "X-CSRFToken": token,
              },
            },
          )
          .finally(() => {
            refreshRequest = null;
          });
      }

      await refreshRequest;

      return apiClient(originalRequest);
    } catch (refreshError) {
      window.dispatchEvent(
        new Event("authentication-expired"),
      );

      return Promise.reject(refreshError);
    }
  },
);

// export default class API {
//   async get(endPoint, config = {}) {
//     try {
//       const response = await apiClient.get(
//         endPoint,
//         config,
//       );

//       return response.data;
//     } catch (err) {
//       console.error(err);
//       return err.response?.data;
//     }
//   }

//   async post(endPoint, body = {}, config = {}) {
//     try {
//       const response = await apiClient.post(
//         endPoint,
//         body,
//         config,
//       );

//       return response.data;
//     } catch (err) {
//       console.error(err);
//       return err.response?.data;
//     }
//   }

//   async update(endPoint, body = {}, config = {}) {
//     try {
//       const response = await apiClient.put(
//         endPoint,
//         body,
//         config,
//       );

//       return response.data;
//     } catch (err) {
//       console.error(err);
//       return err.response?.data;
//     }
//   }

//   async upsert(endPoint, body = {}, config = {}) {
//     try {
//       const response = await apiClient.patch(
//         endPoint,
//         body,
//         config,
//       );

//       return response.data;
//     } catch (err) {
//       console.error(err);
//       return err.response?.data;
//     }
//   }

//   async delete(endPoint, config = {}) {
//     try {
//       const response = await apiClient.delete(
//         endPoint,
//         config,
//       );

//       return response.data;
//     } catch (err) {
//       console.error(err);
//       return err.response?.data;
//     }
//   }
// }


export default class API {
  async get(endPoint, config = {}) {
    const response = await apiClient.get(endPoint, config);
    return response.data;
  }

  async post(endPoint, body = {}, config = {}) {
    const response = await apiClient.post(endPoint, body, config);
    return response.data;
  }

  async update(endPoint, body = {}, config = {}) {
    const response = await apiClient.put(endPoint, body, config);
    return response.data;
  }

  async upsert(endPoint, body = {}, config = {}) {
    const response = await apiClient.patch(endPoint, body, config);
    return response.data;
  }

  async delete(endPoint, config = {}) {
    const response = await apiClient.delete(endPoint, config);
    return response.data;
  }
}