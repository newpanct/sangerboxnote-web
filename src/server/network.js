import axios from "axios";

const instance = axios.create({
  baseURL: "http://218.108.182.182:9000/note",
  timeout: 10000,
});

// helper: 从 headers 中安全读取 authorization（考虑大小写）
function getAuthFromHeaders(headers = {}) {
  // axios 在浏览器中通常会把 header keys 小写处理，但兼容性考虑我们检查几种写法
  return (
    headers.authorization ||
    headers.Authorization ||
    headers['Authorization'] ||
    headers['authorization'] ||
    null
  );
}

// 请求拦截器：每次请求自动带上本地的 authorization（如果有）
instance.interceptors.request.use(
  (config) => {
    try {
      const auth = localStorage.getItem("authorization");
      if (auth) {
        // 如果后端在返回时包含了 "Bearer ..."，我们直接复用。
        // 否则如果你希望总是加 Bearer，可以在这里处理（例如：if (!auth.startsWith('Bearer')) config.headers.Authorization = `Bearer ${auth}`)
        config.headers = config.headers || {};
        config.headers.Authorization = auth;
      }
    } catch (e) {
      // 忽略 localStorage 读取错误
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// 响应拦截器：保存 auth、处理 logout、处理 401，并返回 response.data
instance.interceptors.response.use(
  (response) => {
    // 1) 优先从 response.headers 中读取 authorization 并保存
    try {
      const auth = getAuthFromHeaders(response.headers);
      if (auth) {
        localStorage.setItem("authorization", auth);
      }
    } catch (e) {
      // 忽略
    }

    // 2) 如果这是 logout 接口的响应，则清空 authorization（有些后端可能仍返回新的 header，但我们优先认为 logout 要清）
    try {
      const reqUrl = response?.config?.url || "";
      // 如果你的 logout 是 POST /logout，则如下条件生效；根据需要调整匹配方式
      if (reqUrl.endsWith("/logout") || reqUrl === "/logout") {
        localStorage.removeItem("authorization");
      }
    } catch (e) {
      // ignore
    }

    // 3) 返回后端 data（保持你的原有使用习惯）
    // 如果后端直接在 body 返回对象，就返回 response.data；若没有，退回整个 response
    return response && typeof response.data !== "undefined" ? response.data : response;
  },
  (error) => {
    const status = error.response?.status;

    if (status === 401) {
      // token 失效处理：清理 authorization 并跳到登录页
      localStorage.removeItem("authorization");
      // 这里使用 location.assign 以替换当前历史记录，避免用户回退回受保护页面
      window.location.href = "/login";
    }

    return Promise.reject(error);
  }
);

const request = {
  get(url, params = {}, config = {}) {
    return instance.get(url, { params, ...config });
  },
  post(url, data = {}, config = {}) {
    return instance.post(url, data, { ...config });
  },
  put(url, data = {}, config = {}) {
    return instance.put(url, data, { ...config });
  },
  delete(url, params = {}, config = {}) {
    return instance.delete(url, { params, ...config });
  },
};

request.postForm = (url, data) =>
  request.post(url, data, {
    headers: {
      "Content-Type": "application/x-www-form-urlencoded",
    },
    transformRequest: [
      function (data) {
        const params = new URLSearchParams();
        for (const key in data) {
          params.append(key, data[key]);
        }
        return params.toString();
      },
    ],
  });

export default request;
