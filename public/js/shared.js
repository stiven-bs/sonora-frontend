// import swal from "sweetalert";

import {
  getCurrentUserInfos,
  isLogin,
  getTokenFromLocalStorage,
  getUrlParams,
} from "./func/util.js";

let musicId = null;
let userSearchedWord;

const menuMobileHandler = () => {
  const menuBtn = document.querySelector(".menu__btn");
  const closeBtn = document.querySelector(".close__btn");
  const overLay = document.querySelector(".overly");
  menuBtn.addEventListener("click", () => {
    document.querySelector(".mobile__menu").style.left = `0px`;
    overLay.classList.remove("hidden");
  });

  closeBtn.addEventListener("click", hideMenuMobileHandler);
  overLay.addEventListener("click", hideMenuMobileHandler);
};

const hideMenuMobileHandler = () => {
  document.querySelector(".mobile__menu").style.left = `-240px`;
  document.querySelector(".overly").classList.add("hidden");
};

window.addEventListener("load", () => {
  userSerachInputHandler();
  const loginState = isLogin();
  
  

  const sideBarMenuMobile = document.querySelectorAll(
    ".mobile__menu .side__bar__menu ul",
  );
  const sideBarMenuDesktop = document.querySelectorAll(
    ".side__bar__menu__desktop ul",
  );

  if (loginState) {
    addTemplateWhenIsLogin(sideBarMenuMobile[1]);
    addTemplateWhenIsLogin(sideBarMenuDesktop[1]);

    // sideBarMenuMobile[1].insertAdjacentHTML("beforeend",`
    //   <li class="user__login__mobile log__out">
    //     <a
    //       href="#"
    //       class="user__login flex items-center justify-between hover:text-red-500 transition-colors"
    //       >Log Out
    //       <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-6">
    //         <path stroke-linecap="round" stroke-linejoin="round" d="M15.75 9V5.25A2.25 2.25 0 0 0 13.5 3h-6a2.25 2.25 0 0 0-2.25 2.25v13.5A2.25 2.25 0 0 0 7.5 21h6a2.25 2.25 0 0 0 2.25-2.25V15m3 0 3-3m0 0-3-3m3 3H9" />
    //       </svg>
    //     </a>
    //   </li>

    // `)
  } else {
    // sideBarMenuMobile[1].insertAdjacentHTML("beforeend",`
    //   <li class="user__login__mobile log__in">
    //     <a
    //       href="login.html"
    //       class="user__login flex items-center justify-between hover:text-teal-700 transition-colors"
    //       >Log In
    //       <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-6">
    //         <path stroke-linecap="round" stroke-linejoin="round" d="M8.25 9V5.25A2.25 2.25 0 0 1 10.5 3h6a2.25 2.25 0 0 1 2.25 2.25v13.5A2.25 2.25 0 0 1 16.5 21h-6a2.25 2.25 0 0 1-2.25-2.25V15M12 9l3 3m0 0-3 3m3-3H2.25" />
    //       </svg>
    //     </a>
    //   </li>

    // `)
    addTemplateWhenIsNotLogin(sideBarMenuMobile[1]);
    addTemplateWhenIsNotLogin(sideBarMenuDesktop[1]);
  }
});

const addTemplateWhenIsLogin = (wrapper) => {
  wrapper.insertAdjacentHTML(
    "beforeend",
    `
      <li class="user__login__mobile log__out">
        <a
          href="#"
          class="user__login flex items-center justify-between hover:text-red-500 transition-colors"
          >Log Out
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-6">
            <path stroke-linecap="round" stroke-linejoin="round" d="M15.75 9V5.25A2.25 2.25 0 0 0 13.5 3h-6a2.25 2.25 0 0 0-2.25 2.25v13.5A2.25 2.25 0 0 0 7.5 21h6a2.25 2.25 0 0 0 2.25-2.25V15m3 0 3-3m0 0-3-3m3 3H9" />
          </svg>
        </a>        
      </li>
  `,
  );
};

const addTemplateWhenIsNotLogin = (wrapper) => {
  wrapper.insertAdjacentHTML(
    "beforeend",
    `
      <li class="user__login__mobile log__in">
        <a
          href="login.html"
          class="user__login flex items-center justify-between hover:text-teal-700 transition-colors"
          >Log In
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-6">
            <path stroke-linecap="round" stroke-linejoin="round" d="M8.25 9V5.25A2.25 2.25 0 0 1 10.5 3h6a2.25 2.25 0 0 1 2.25 2.25v13.5A2.25 2.25 0 0 1 16.5 21h-6a2.25 2.25 0 0 1-2.25-2.25V15M12 9l3 3m0 0-3 3m3-3H2.25" />
          </svg>
        </a>        
      </li>
  `,
  );
};

window.logOut = () => {
  swal({
    title: "Log Out?",
    text: "Are you sure you want to log out?",
    icon: "warning",
    className: "sonora-warning",
    buttons: ["No", "Yes"],
  }).then((res) => {
    if (res) {
      localStorage.removeItem("userToken");
      location.reload();
    }
  });
};

const urlSearchHandler = (searchedWord) => {
  let url = new URL(location.href);
  let searchParams = url.searchParams;
  searchParams.set("q", searchedWord);
  url.search = searchParams.toString();
  history.pushState({}, "", url);
  userSearchedWord = searchedWord;
};

const userSerachInputHandler = async () => {
  const searchInput = document.querySelector(".search__input");
  const searchBtn = document.querySelector(".search__btn");

  searchInput.addEventListener("keyup", (event) => {
    userSearchedWord = event.target.value;
    if (event.key === "Enter") {
      let url = new URL(location.href);
      let searchParams = url.searchParams;
      searchParams.set("page", 1);
      url.search = url.searchParams.toString();
      history.pushState({}, "", url);
      urlSearchHandler(userSearchedWord);
      getSearchedMusic();
    }
  });

  searchBtn.addEventListener("click", () => {
    let url = new URL(location.href);
    let searchParams = url.searchParams;
    searchParams.set("page", 1);
    url.search = url.searchParams.toString();
    history.pushState({}, "", url);
    urlSearchHandler(userSearchedWord);
    getSearchedMusic();
  });
};

const getSearchedMusic = async () => {
  const mainContentWrapper = document.querySelector(".main__content");
  const searchWrapper = document.querySelector(".search__wrapper");
  const searchedBoxs = document.querySelector(".searched__boxs");
  const searchedBoxsResult = document.querySelector(".searched__boxs__result");
  const totalMusicFindedWrapper = document.querySelector(
    ".total__music__finded__wrapper",
  );
  const totalMusicFindedCount = document.querySelector(
    ".total__music__finded__count",
  );

  const serachedMessage = document.querySelector(".serached__message");
  let filtredMusics = null;

  const loader = document.querySelector(".loader-wrapper");
  loader.classList.remove("hidden!");

  try {
    const request = await fetch(
      `https://sonora-backend-ueoc.onrender.com/api/songs/search?q=${getUrlParams("q")}`,
    );
    const result = await request.json();
    totalMusicFindedWrapper.classList.remove("hidden");
    totalMusicFindedCount.innerHTML = result.total;
    mainContentWrapper.innerHTML = "";
    searchedBoxs.innerHTML = "";
    serachedMessage.classList.add("hidden");
    searchWrapper.classList.remove("hidden");

    let url = new URL(location.href);
    let searchParams = url.searchParams;

    if (result.songs.length >= 1) {
      searchedBoxsResult.classList.remove("hidden");
      let findedMusics = paginatioHandler(
        document.querySelector(".pagination__search__wrapper"),
        result.songs,
        10,
        getUrlParams("page"),
      );
      addMusicHTMLTemplate(findedMusics, searchedBoxs);
      document
        .querySelectorAll(".pagination__search__wrapper")
        .forEach((item) => {
          item.addEventListener("click", (event) => {
            window.scrollTo(0, 0);
            searchParams.set("q", userSearchedWord);
            url.searchParams.delete("page", url.search.split("=")[2]);
            searchParams.set("page", event.target.innerHTML.trim());
            url.search = searchParams.toString();
            history.pushState({}, "", url);
            getSearchedMusic();
          });
        });
    } else {
      serachedMessage.classList.remove("hidden");
      document.querySelector(".pagination__search__wrapper").innerHTML = "";
    }
  } finally {
    loader.classList.add("hidden!");
  }
};

const getAllMusics = async () => {
  const request = await fetch(
    "https://sonora-backend-ueoc.onrender.com/api/songs?page=1&limit=30",
    {
      headers: {
        Authorization: `Bearer ${getTokenFromLocalStorage("userToken")}`,
      },
    },
  );

  const result = await request.json();

  return result.songs;
};

const getLikedMusics = async () => {
  const request = await fetch(
    "https://sonora-backend-ueoc.onrender.com/api/liked-songs",
    {
      headers: {
        Authorization: `Bearer ${getTokenFromLocalStorage("userToken")}`,
      },
    },
  );

  const result = await request.json();

  return result;
};

const getUserPlayLists = async () => {
  const request = await fetch(
    "https://sonora-backend-ueoc.onrender.com/api/playlists",
    {
      headers: {
        Authorization: `Bearer ${getTokenFromLocalStorage("userToken")}`,
      },
    },
  );

  const result = await request.json();
  const updatePlayList = result.playlists.filter(
    (item) => item._id !== "liked-songs",
  );

  return updatePlayList;
};

const getUserPlayListDetails = async () => {
  const playlistId = getUrlParams("playList");

  const request = await fetch(
    `https://sonora-backend-ueoc.onrender.com/api/playlists/liked-songs`,
    {
      headers: {
        Authorization: `Bearer ${getTokenFromLocalStorage("userToken")}`,
      },
    },
  );

  const result = await request.json();

  return result;
};

window.musicLikeHandler = async (musicId) => {
  if (isLogin()) {
    const loader = document.querySelector(".loader-wrapper");
    loader.classList.remove("hidden!");
    try {
      const request = await fetch(
        `https://sonora-backend-ueoc.onrender.com/api/liked-songs/${musicId}`,
        {
          method: "PUT",
          headers: {
            Authorization: `Bearer ${getTokenFromLocalStorage("userToken")}`,
          },
        },
      );
      const result = await request.json();
      if (result.success) {
        swal({
          timer: 2500,
          title: result.message,
          icon: "success",
          className: "sonora-success",
        }).then(async () => {
          loader.classList.remove("hidden!");

          try {
            const allMusics = await getAllMusics();
            if (document.querySelector(".pagination__wrapper")) {
              const slicedMusic = paginatioHandler(
                document.querySelector(".pagination__wrapper"),
                allMusics,
                10,
                getUrlParams("page"),
              );
              document
                .querySelectorAll(".pagination__wrapper")
                .forEach((item) => {
                  item.addEventListener("click", (event) => {
                    let url = new URL(location.href);
                    let searchParams = url.searchParams;
                    searchParams.set("page", event.target.innerHTML.trim());
                    url.search = searchParams.toString();
                    history.pushState({}, "", url);
                    const slicedMusic = paginatioHandler(
                      document.querySelector(".pagination__wrapper"),
                      allMusics,
                      10,
                      getUrlParams("page"),
                    );

                    addMusicHTMLTemplate(
                      slicedMusic,
                      document.querySelector(".musics__boxs"),
                    );
                  });
                });
              addMusicHTMLTemplate(
                slicedMusic,
                document.querySelector(".musics__boxs"),
              );
            }
            addMusicHTMLTemplate(
              allMusics.slice(-5),
              document.querySelector(".madefor__you__boxs"),
            );
          } finally {
            loader.classList.add("hidden!");
          }
        });
      }
    } finally {
      loader.classList.add("hidden!");
    }
  } else {
    location.replace("login.html");
  }
};

window.musicUnLikeHandler = async (musicId) => {
  const loader = document.querySelector(".loader-wrapper");
  loader.classList.remove("hidden!");
  try {
    const request = await fetch(
      `https://sonora-backend-ueoc.onrender.com/api/liked-songs/${musicId}`,
      {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${getTokenFromLocalStorage("userToken")}`,
        },
      },
    );
    const result = await request.json();
    if (result.success) {
      swal({
        timer: 2500,
        title: result.message,
        icon: "success",
        className: "sonora-success",
      }).then(async () => {
        loader.classList.remove("hidden!");

        try {
          const allMusic = await getAllMusics();
          if (document.querySelector(".pagination__wrapper")) {
            const slicedMusic = paginatioHandler(
              document.querySelector(".pagination__wrapper"),
              allMusic,
              10,
              getUrlParams("page"),
            );
            document
              .querySelectorAll(".pagination__wrapper")
              .forEach((item) => {
                item.addEventListener("click", (event) => {
                  let url = new URL(location.href);
                  let searchParams = url.searchParams;
                  searchParams.set("page", event.target.innerHTML.trim());
                  url.search = searchParams.toString();
                  history.pushState({}, "", url);
                  const slicedMusic = paginatioHandler(
                    document.querySelector(".pagination__wrapper"),
                    allMusic,
                    10,
                    getUrlParams("page"),
                  );

                  addMusicHTMLTemplate(
                    slicedMusic,
                    document.querySelector(".musics__boxs"),
                  );
                });
              });
            addMusicHTMLTemplate(
              slicedMusic,
              document.querySelector(".musics__boxs"),
            );
          }

          addMusicHTMLTemplate(
            allMusic.slice(-5),
            document.querySelector(".madefor__you__boxs"),
          );
        } finally {
          loader.classList.add("hidden!");
        }
      });
    }
  } finally {
    loader.classList.add("hidden!");
  }
};

const addMusicHTMLTemplate = (music, wrapper) => {
  if (wrapper) {
    wrapper.innerHTML = "";
    music.forEach((music) => {
      wrapper.insertAdjacentHTML(
        "beforeend",
        `
     
                <div class="main__box ">
                  <div class="main-img w-full relative">
                 <div onclick="playMusicHandler('${music._id}')" class="play__music__icon absolute inset-0 m-auto size-12 section__style rounded-full! flex items-center justify-center cursor-pointer">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" class="size-6 text-neongreen">
                      <path fill-rule="evenodd" d="M4.5 5.653c0-1.427 1.529-2.33 2.779-1.643l11.54 6.347c1.295.712 1.295 2.573 0 3.286L7.28 19.99c-1.25.687-2.779-.217-2.779-1.643V5.653Z" clip-rule="evenodd" />
                    </svg>
                 </div>

                    <img
                    src="${music.cover.startsWith("http") ? music.cover : `http://https://sonora-backend-ueoc.onrender.com${music.cover}`}"
  alt=""
                      class="rounded-2xl"
                      alt=""
                    />
                  </div>
                  <div
                    class="box__infos flex items-center justify-between pt-2"
                  >
                    <div class="box__infos__text text-sm xs:text-base w-20">
                      <h3 class="box__infos__name inter-bold line-clamp-1 text-white">
                        ${music.title}
                      </h3>
                      <p class="box__infos__signer line-clamp-1! inter-medium text-gray-200">
                        ${music.artist}
                      </p>
                    </div>
                    <div class="box__infos__icon flex items-center gap-1 flex-col xs:flex-row">
                      <div class="like">
                        ${
                          music.isLiked
                            ? `
                      <svg onclick="musicUnLikeHandler('${music._id}')" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" class="size-6 text-neongreen cursor-pointer" fill="currentColor" class="size-6">
                        <path d="m11.645 20.91-.007-.003-.022-.012a15.247 15.247 0 0 1-.383-.218 25.18 25.18 0 0 1-4.244-3.17C4.688 15.36 2.25 12.174 2.25 8.25 2.25 5.322 4.714 3 7.688 3A5.5 5.5 0 0 1 12 5.052 5.5 5.5 0 0 1 16.313 3c2.973 0 5.437 2.322 5.437 5.25 0 3.925-2.438 7.111-4.739 9.256a25.175 25.175 0 0 1-4.244 3.17 15.247 15.247 0 0 1-.383.219l-.022.012-.007.004-.003.001a.752.752 0 0 1-.704 0l-.003-.001Z" />
                      </svg>

                      `
                            : `
                      <svg onclick="musicLikeHandler('${music._id}')" xmlns="http://www.w3.org/2000/svg" class="size-6 text-neongreen cursor-pointer" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-6">
                        <path stroke-linecap="round" stroke-linejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12Z" />
                      </svg>
                      `
                        }
                      </div>
                    
                    

                    <div class="book__mark">

                    ${
                      music.isBookmarked
                        ? `
                      <svg onclick="removeFromPlaylilst('${music._id}')" onclick="" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" class="size-6 text-neongreen cursor-pointer">
                        <path fill-rule="evenodd" d="M6.32 2.577a49.255 49.255 0 0 1 11.36 0c1.497.174 2.57 1.46 2.57 2.93V21a.75.75 0 0 1-1.085.67L12 18.089l-7.165 3.583A.75.75 0 0 1 3.75 21V5.507c0-1.47 1.073-2.756 2.57-2.93Z" clip-rule="evenodd" />
                      </svg>

                      `
                        : `
                       <svg onclick="getMusicIdForPlaylist('${music._id}')" class="size-6 text-neongreen cursor-pointer" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-6">
                        <path stroke-linecap="round" stroke-linejoin="round" d="M17.593 3.322c1.1.128 1.907 1.077 1.907 2.185V21L12 17.25 4.5 21V5.507c0-1.108.806-2.057 1.907-2.185a48.507 48.507 0 0 1 11.186 0Z" />
                      </svg>
                      
                      `
                    }
                     

                    
                    </div>
                    
                    </div>
                  </div>
                </div>
              
      
    `,
      );
    });
  }
};

const showPlayList = () => {
  const playlistsModal = document.querySelector(".playlists__modal");
  const playlistOverly = document.querySelector(".playlist__overly");
  const closeBtn = document.querySelector(".close__overly__btn");
  preaperePlaylistModalBoxs();

  playlistsModal.classList.remove("hidden");
  playlistsModal.classList.add("flex");
  playlistOverly.classList.remove("hidden");
  closeBtn.addEventListener("click", hidePlayList);
};

const hidePlayList = () => {
  const playlistsModal = document.querySelector(".playlists__modal");
  const playlistOverly = document.querySelector(".playlist__overly");
  playlistsModal.classList.add("hidden");
  playlistsModal.classList.remove("flex");
  playlistOverly.classList.add("hidden");
};

const preaperePlaylistModalBoxs = async () => {
  const loader = document.querySelector(".loader-wrapper");
  loader.classList.remove("hidden!");
  try {
    const userPlayLists = await getUserPlayLists();
    const playlistOverlyContent = document.querySelector(
      ".playlist__overLy__content",
    );
    playlistOverlyContent.innerHTML = "";
    if (userPlayLists.length) {
      playlistOverlyContent.className =
        "playlist__overLy__content mt-3 max-h-[197px] overflow-y-auto divide-y divide-white/5 rounded-[5px] section__style";
      userPlayLists.forEach((item) => {
        playlistOverlyContent.insertAdjacentHTML(
          "beforeend",
          `
          <div onclick="addToPlaylilst('${item._id}')" class="playlist__box cursor-pointer flex items-center justify-between py-2 px-2.5 ">
              <div class="playlist__box__icon">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  class="size-6 text-neongreen"
                >
                  <path
                    fill-rule="evenodd"
                    d="M12 3.75a.75.75 0 0 1 .75.75v6.75h6.75a.75.75 0 0 1 0 1.5h-6.75v6.75a.75.75 0 0 1-1.5 0v-6.75H4.5a.75.75 0 0 1 0-1.5h6.75V4.5a.75.75 0 0 1 .75-.75Z"
                    clip-rule="evenodd"
                  />
                </svg>
              </div>
              <div class="playlist__info flex items-center gap-3">
                <div>
                  <h2 class="text-white inter-bold">${item.title}</h2>
                  <p class="text-white/60 inter-medium">songs <span>${item.songs.length} </span></p>
                </div>
                <img src="${item.cover.startsWith("https") ? `${item.cover}` : `https://sonora-backend-ueoc.onrender.com${item.cover}`}" class="size-12 rounded-xl" alt="">
              </div>
            </div>
          
        `,
        );
      });
    } else {
      playlistOverlyContent.innerHTML =
        "<h2 class='text-center text-xl py-1.5 text-red-500'>You don't have any playlists yet!</h2>";
    }
  } finally {
    loader.classList.add("hidden!");
  }
  getUserPlayLists().then((res) => {});
};

window.getMusicIdForPlaylist = (musicID) => {
  showPlayList();
  musicId = musicID;
};

window.addToPlaylilst = async (playlisId) => {
  showPlayList();
  if (isLogin()) {
    const loader = document.querySelector(".loader-wrapper");
    loader.classList.remove("hidden!");
    try {
      const request = await fetch(
        `https://sonora-backend-ueoc.onrender.com/api/playlists/${playlisId}/songs`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${getTokenFromLocalStorage("userToken")}`,
          },
          body: JSON.stringify({ songId: musicId }),
        },
      );
      const result = await request.json();
      if (result.success) {
        swal({
          timer: 2500,
          title: "music added successfuly",
          icon: "success",
          className: "sonora-success",
        }).then(async () => {
          try {
            loader.classList.remove("hidden!");

            const allMusic = await getAllMusics();
            if (document.querySelector(".pagination__wrapper")) {
              const slicedMusic = paginatioHandler(
                document.querySelector(".pagination__wrapper"),
                allMusic,
                10,
                getUrlParams("page"),
              );
              document
                .querySelectorAll(".pagination__wrapper")
                .forEach((item) => {
                  item.addEventListener("click", (event) => {
                    let url = new URL(location.href);
                    let searchParams = url.searchParams;
                    searchParams.set("page", event.target.innerHTML.trim());
                    url.search = searchParams.toString();
                    history.pushState({}, "", url);
                    const slicedMusic = paginatioHandler(
                      document.querySelector(".pagination__wrapper"),
                      allMusic,
                      10,
                      getUrlParams("page"),
                    );

                    addMusicHTMLTemplate(
                      slicedMusic,
                      document.querySelector(".musics__boxs"),
                    );
                  });
                });
              addMusicHTMLTemplate(
                slicedMusic,
                document.querySelector(".musics__boxs"),
              );
            }
            addMusicHTMLTemplate(
              allMusic.slice(-5),
              document.querySelector(".madefor__you__boxs"),
            );
            hidePlayList();
          } finally {
            loader.classList.add("hidden!");
          }
        });
      } else {
        location.replace("login.html");
      }
    } finally {
      loader.classList.add("hidden!");
    }
  }
};

window.removeFromPlaylilst = async (musicID) => {
  const loader = document.querySelector(".loader-wrapper");
  loader.classList.remove("hidden!");
  try {
    const request = await fetch(
      `https://sonora-backend-ueoc.onrender.com/api/playlists/songs/${musicID}`,
      {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${getTokenFromLocalStorage("userToken")}`,
        },
      },
    );
    const result = await request.json();
    if (result.success) {
      swal({
        timer: 2500,
        title: "music removed successfuly",
        icon: "success",
        className: "sonora-success",
      }).then(async () => {
        try {
          loader.classList.remove("hidden!");
          const allMusic = await getAllMusics();
          if (document.querySelector(".pagination__wrapper")) {
            const slicedMusic = paginatioHandler(
              document.querySelector(".pagination__wrapper"),
              allMusic,
              10,
              getUrlParams("page"),
            );
            document
              .querySelectorAll(".pagination__wrapper")
              .forEach((item) => {
                item.addEventListener("click", (event) => {
                  let url = new URL(location.href);
                  let searchParams = url.searchParams;
                  searchParams.set("page", event.target.innerHTML.trim());
                  url.search = searchParams.toString();
                  history.pushState({}, "", url);
                  const slicedMusic = paginatioHandler(
                    document.querySelector(".pagination__wrapper"),
                    allMusic,
                    10,
                    getUrlParams("page"),
                  );

                  addMusicHTMLTemplate(
                    slicedMusic,
                    document.querySelector(".musics__boxs"),
                  );
                });
              });
            addMusicHTMLTemplate(
              slicedMusic,
              document.querySelector(".musics__boxs"),
            );
          }

          addMusicHTMLTemplate(
            allMusic.slice(-5),
            document.querySelector(".madefor__you__boxs"),
          );
        } finally {
          loader.classList.add("hidden!");
        }
      });
    }
  } finally {
    loader.classList.add("hidden!");
  }
};

const getPlaylistDetails = async () => {
  const playlistId = getUrlParams("playListId");
  const request = await fetch(
    `https://sonora-backend-ueoc.onrender.com/api/playlists/${playlistId}`,
    {
      headers: {
        Authorization: `Bearer ${getTokenFromLocalStorage("userToken")}`,
      },
    },
  );
  const result = await request.json();

  return result.playlist;
};

const addPlayListHTMLTemplate = (playlist, wrapper) => {
  wrapper.innerHTML = "";
  playlist.forEach((item) => {
    wrapper.insertAdjacentHTML(
      "beforeend",
      `
      
        <div
          class="playlist__box rounded-2xl border border-white/30 bg-white/10 h-[200px] transition-all hover:-translate-y-1"
        >
        <a href="#" onclick="addPlaylistDetailsToMianPage('${item._id}')">
           <img
          src="${item.cover.startsWith("https://") ? "https://placehold.co/600x600/101510/9cff57?text=My+Playlist" : `https://sonora-backend-ueoc.onrender.com${item.cover}`}"
          alt=""
  class="playlist__cover rounded-2xl h-[60%] w-full object-cover"
/>
        </a>
         
         <div class="flex items-center justify-between">
         
         <div>
          <h2
            class="palylist__name mt-2 pl-2.5 text-lg text-white inter-medium"
          >
            ${item.title}
          </h2>
          <h2
            class="palylist__count__wrapper pl-2.5 text-base text-white/70 inter-medium"
          >
            Songs <span class="playlist__count"> ${item.songs.length}</span>
          </h2>
         
         </div>
          
          <div class="remove__btn" onclick="removePlaylist('${item._id}')">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" class="size-6 text-neongreen cursor-pointer">
  <path fill-rule="evenodd" d="M16.5 4.478v.227a48.816 48.816 0 0 1 3.878.512.75.75 0 1 1-.256 1.478l-.209-.035-1.005 13.07a3 3 0 0 1-2.991 2.77H8.084a3 3 0 0 1-2.991-2.77L4.087 6.66l-.209.035a.75.75 0 0 1-.256-1.478A48.567 48.567 0 0 1 7.5 4.705v-.227c0-1.564 1.213-2.9 2.816-2.951a52.662 52.662 0 0 1 3.369 0c1.603.051 2.815 1.387 2.815 2.951Zm-6.136-1.452a51.196 51.196 0 0 1 3.273 0C14.39 3.05 15 3.684 15 4.478v.113a49.488 49.488 0 0 0-6 0v-.113c0-.794.609-1.428 1.364-1.452Zm-.355 5.945a.75.75 0 1 0-1.5.058l.347 9a.75.75 0 1 0 1.499-.058l-.346-9Zm5.48.058a.75.75 0 1 0-1.498-.058l-.347 9a.75.75 0 0 0 1.5.058l.345-9Z" clip-rule="evenodd" />
</svg>
        </div>
         </div>
        </div>
      
    `,
    );
  });
};

window.removePlaylist = (playlistId) => {
  swal({
    title: "Remove",
    text: "Are you sure you want to remove this playlist?",
    icon: "warning",
    className: "sonora-warning",
    buttons: ["No", "Yes"],
  }).then(async (res) => {
    if (res) {
      const loader = document.querySelector(".loader-wrapper");
      loader.classList.remove("hidden!");
      try {
        const request = await fetch(
          `https://sonora-backend-ueoc.onrender.com/api/playlists/${playlistId}`,
          {
            method: "DELETE",
            headers: {
              Authorization: `Bearer ${getTokenFromLocalStorage("userToken")}`,
            },
          },
        );
        let result = await request.json();
        if (result.success) {
          swal({
            timer: 2500,
            title: result.message,
            icon: "success",
            className: "sonora-success",
          }).then(async () => {
            try {
              loader.classList.remove("hidden!");
              const userPlaylist = await getUserPlayLists();
              let slicedPalaylist = paginatioHandler(
                document.querySelector(".playlist__boxs"),
                userPlaylist,
                4,
                getUrlParams("page"),
              );
              addPlayListHTMLTemplate(
                slicedPalaylist,
                document.querySelector(".playlist__boxs"),
              );

              addPlayListHTMLTemplate(
                userPlaylist.slice(-4),
                document.querySelector(".playlist__boxs"),
              );
            } finally {
              loader.classList.add("hidden!");
              console.log("loaded");
            }
          });
        }
      } finally {
        loader.classList.add("hidden!");
      }
    }
  });
};

const addPlayListDetailsTableItems = (music, wrapper) => {
  music.forEach((item, index) => {
    let totalSeconds = Math.floor(item.duration);

    let minutes = Math.floor(totalSeconds / 60);
    let seconds = totalSeconds % 60;

    let result = `${minutes}:${String(seconds).padStart(2, "0")}`;

    wrapper.insertAdjacentHTML(
      "beforeend",
      `
    <tr onclick="playMusicHandler('${item._id}')" class="table__row *:text-center *:inter-bold *:p-2 cursor-pointer ">
                      <td
                        class="inter-bold text-white music__number hidden sm:table-cell"
                      >
                        ${index + 1}
                      </td>
                      <td class="flex items-center sm:justify-center gap-1">
                        <img
                          src="${item.cover}"
                          class="size-12 rounded-[5px]"
                          alt=""
                        />
                        <div class="text-left">
                          <h2 class="inter-bold text-white music__name line-clamp-1">
                            ${item.title}
                          </h2>
                          <p class="inter-medium! text-white/50 music__artist line-clamp-1">
                            ${item.artist}
                          </p>
                        </div>
                      </td>
                      <td
                        class="inter-bold text-white music__album hidden sm:table-cell"
                      >
                        ${item.album}
                      </td>
                      <td
                        class="inter-bold text-white music__date hidden lg:table-cell"
                      >
                        ${item.createdAt.slice(0, 10)}
                      </td>
                      <td class="inter-bold text-white music__duration">
                        ${result}
                      </td>
                      <td class="isplay opacity-0">
                      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" class="size-6 ">
                      <path fill-rule="evenodd" d="M4.5 5.653c0-1.427 1.529-2.33 2.779-1.643l11.54 6.347c1.295.712 1.295 2.573 0 3.286L7.28 19.99c-1.25.687-2.779-.217-2.779-1.643V5.653Z" clip-rule="evenodd"></path>
                    </svg>
                    </td>
                    </tr>
      
    `,
    );
  });
};

const paginatioHandler = (wrapper, arr, count, currentPage) => {
  const paginationBtnsCount = Math.ceil(arr.length / count);
  wrapper.innerHTML = "";
  for (let i = 1; i <= paginationBtnsCount; i++) {
    wrapper.insertAdjacentHTML(
      "beforeend",
      `
        <button
          data-page="${i}"
          class="section__style ${currentPage == i ? "pagination--active" : ""} py-1.5 px-3 rounded-[5px]! inter-bold w-10 text-center"
        >
          ${i}
        </button>
      `,
    );
  }

  const startIndex = (currentPage - 1) * count;
  const endIndex = startIndex + count;

  return arr.slice(startIndex, endIndex);
};

const getLikedPlaylistDetails = async () => {
  const request = await fetch(
    `https://sonora-backend-ueoc.onrender.com/api/playlists/liked-songs`,
    {
      headers: {
        Authorization: `Bearer ${getTokenFromLocalStorage("userToken")}`,
      },
    },
  );

  const result = await request.json();

  return result.playlist;
};

const createLikedBoxInProfile = (wrapper, likedSongs) => {
  wrapper.innerHTML = "";
  likedSongs.forEach((item) => {
    wrapper.insertAdjacentHTML(
      "beforeend",
      `
        <div onclick="playMusicHandler('${item._id}')"
                    class="liked__box flex items-center justify-between pb-2"
                  >
                    <div
                      class="liked__box__left flex items-center gap-2 xl:gap-5"
                    >
                      <img
                        src="${item.cover}"
                        class="w-10 xl:w-15 rounded-[5px]"
                        alt=""
                      />
                      <div class="licked__box__text">
                        <h2
                          class="text-white inter-medium text-sm lg:text-base line-clamp-1"
                        >
                          ${item.title}
                        </h2>
                        <span
                          class="text-white/50 inter-medium text-xs lg:text-baseline-clamp-1"
                          >${item.artist}</span
                        >
                      </div>
                    </div>
                    <div class="liked__box__right hidden lg:inline-block">
                       
                    ${
                      item.isLiked
                        ? `
                      <svg  xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" class="size-6 text-neongreen" fill="currentColor" class="size-6">
                        <path d="m11.645 20.91-.007-.003-.022-.012a15.247 15.247 0 0 1-.383-.218 25.18 25.18 0 0 1-4.244-3.17C4.688 15.36 2.25 12.174 2.25 8.25 2.25 5.322 4.714 3 7.688 3A5.5 5.5 0 0 1 12 5.052 5.5 5.5 0 0 1 16.313 3c2.973 0 5.437 2.322 5.437 5.25 0 3.925-2.438 7.111-4.739 9.256a25.175 25.175 0 0 1-4.244 3.17 15.247 15.247 0 0 1-.383.219l-.022.012-.007.004-.003.001a.752.752 0 0 1-.704 0l-.003-.001Z" />
                      </svg>

                      `
                        : `
                      <svg xmlns="http://www.w3.org/2000/svg" class="size-6 text-neongreen" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-6">
                        <path stroke-linecap="round" stroke-linejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12Z" />
                      </svg>
                      `
                    }
                    
                    
                    </div>
                  </div>
        
        
      `,
    );
  });
};

export {
  menuMobileHandler,
  hideMenuMobileHandler,
  getAllMusics,
  addMusicHTMLTemplate,
  addPlayListHTMLTemplate,
  getLikedMusics,
  paginatioHandler,
  getUserPlayLists,
  getUserPlayListDetails,
  createLikedBoxInProfile,
  addPlayListDetailsTableItems,
  getPlaylistDetails,
  getLikedPlaylistDetails,
  userSerachInputHandler,
  hidePlayList,
  urlSearchHandler,
  getSearchedMusic,
};
