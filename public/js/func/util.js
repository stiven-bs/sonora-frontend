const saveTokenInLocalStorage = (token) => {
  localStorage.setItem("userToken", token);
};

const getTokenFromLocalStorage = (key) => {
  return localStorage.getItem(key);
};

const getCurrentUserInfos = async () => {
  const token = getTokenFromLocalStorage("userToken");
  const data = await fetch(
    "https://sonora-backend-ueoc.onrender.com/api/auth/me",
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    },
  );

  const user = await data.json();

  return user;
};

const isLogin = () => {
  return getTokenFromLocalStorage("userToken") ? true : false;
};

const getUrlParams = (key) => {
  let href = new URL(location.href);
  return href.searchParams.get(key);
};

const removeUrlParams = () => {
  const url = new URL(location.href);
  url.search = "";
  history.pushState({}, "", url);
};

export {
  saveTokenInLocalStorage,
  getTokenFromLocalStorage,
  getCurrentUserInfos,
  getUrlParams,
  isLogin,
  removeUrlParams,
};
