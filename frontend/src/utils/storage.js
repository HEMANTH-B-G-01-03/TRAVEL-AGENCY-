const TOKEN_KEY = 'busgo.token';
const USER_KEY = 'busgo.user';

const read = (key) => {
  try {
    return window.localStorage.getItem(key);
  } catch {
    return null;
  }
};

const write = (key, value) => {
  try {
    window.localStorage.setItem(key, value);
  } catch {
    /* storage unavailable, session will not persist */
  }
};

export const storage = {
  getToken: () => read(TOKEN_KEY),
  setToken: (token) => write(TOKEN_KEY, token),
  getUser: () => {
    try {
      return JSON.parse(read(USER_KEY));
    } catch {
      return null;
    }
  },
  setUser: (user) => write(USER_KEY, JSON.stringify(user)),
  clear: () => {
    try {
      window.localStorage.removeItem(TOKEN_KEY);
      window.localStorage.removeItem(USER_KEY);
    } catch {
      /* ignore */
    }
  },
};
