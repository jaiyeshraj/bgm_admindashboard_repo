import axios from 'axios';
import { language } from 'configs/translations';

// Default API will be your root
const TIMEOUT = 20000;
const HEADERS = {
  'Api-Version': '1.0.0',
  'x-app-version': '1.0.0',
  'x-api-key': process.env.REACT_APP_X_API_KEY,
  'Accept-Language': language,
  // 'Content-Type': 'application/json',
};
const HEADERS1 = {
  'Api-Version': '1.0.0',
  'x-app-version': '1.0.0',
  'x-api-key': process.env.REACT_APP_X_API_KEY,
  'Accept-Language': language,
  'Content-Type': 'application/octet-stream',
};
const Authorization = () => window.localStorage.getItem('token');
const refreshAuthorization = () => window.localStorage.getItem('refreshToken');

class ApiService {
  constructor({ baseURL, timeout = TIMEOUT, headers = HEADERS, auth, apiCall }) {
    const client = axios.create({
      baseURL,
      timeout,
      headers,
      auth,
    });

    if (apiCall === 'normalCall') {
      client.interceptors.request.use(
        config => {
          config.headers['Content-Type'] = 'application/json';
          if (Authorization()) {
            config.headers.Authorization = 'Bearer ' + Authorization();
          }

          return config;
        },
        async error => {
          return Promise.reject(error);
        }
      );
    }
    if (apiCall === 'refreshCall') {
      client.interceptors.request.use(
        function (config) {
          if (refreshAuthorization()) {
            config.headers.Authorization = 'Bearer ' + refreshAuthorization();
          }
          return config;
        },
        function (error) {
          return Promise.reject(error);
        }
      );
    }
    if (apiCall === 'videoStreamCall') {
      client.interceptors.request.use(
        function (config) {
          config.headers['Content-Type'] = 'application/octet-stream';
          if (Authorization()) {
            config.headers.Authorization = 'Bearer ' + Authorization();
          }

          return config;
        },
        function (error) {
          return Promise.reject(error);
        }
      );
    }

    client.interceptors.response.use(
      res => {
        return res;
      },
      async err => {
        const originalConfig = err.config;
        originalConfig._retry = false;
        return Promise.reject(err);
      }
    );

    this.client = client;
  }

  handleSuccess(response) {
    return response;
  }

  handleError(error) {
    return Promise.reject(error);
  }

  get(path) {
    return this.client.get(path).then(response => response.data);
  }

  post(path, payload) {
    return this.client.post(path, JSON.stringify(payload)).then(response => response.data);
  }

  imgPost(path, payload) {
    console.log('payload', payload);
    return this.client.post(path, payload).then(response => response.data);
  }

  imgPut(path, payload) {
    return this.client.put(path, payload).then(response => response.data);
  }

  put(path, payload) {
    return this.client.put(path, JSON.stringify(payload)).then(response => response.data);
  }

  patch(path, payload) {
    return this.client.patch(path, JSON.stringify(payload)).then(response => response.data);
  }

  delete(path, payload) {
    return this.client.delete(path, { data: payload }).then(response => response.data);
  }
}

export default ApiService;
