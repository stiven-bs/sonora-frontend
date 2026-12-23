import {
  menuMobileHandler,
  hideMenuMobileHandler,
  addMusicHTMLTemplate,
  getAllMusics,
  paginatioHandler,
  addPlayListHTMLTemplate,
  getUserPlayLists,
  getLikedMusics,
  addPlayListDetailsTableItems,
  createLikedBoxInProfile,
  getLikedPlaylistDetails,
  userSerachInputHandler,
  hidePlayList,
  urlSearchHandler,
  getSearchedMusic,
} from "./shared.js";

import {
  getUrlParams,
  getCurrentUserInfos,
  isLogin,
  getTokenFromLocalStorage,
  removeUrlParams
} from "./func/util.js";

let avatar = null;

const swiperW = document.querySelector(".mySwiper");

if (swiperW) {
  const swiper = new Swiper(".mySwiper", {
    navigation: {
      nextEl: ".swiper-button-prev-custom",
      prevEl: ".swiper-button-next-custom ",
    },
    loop: true,
    autoplay: {
      delay: 2000,
      disableOnInteraction: false,
    },
    pagination: {
      el: ".swiper-pagination",
    },
  });
}

const getingDataLoadingHandler = async (data, wrapper) => {
  const loader = document.querySelector(".loader-wrapper");
  loader.classList.remove("hidden");
  try {
    const res = await data;

    addMusicHTMLTemplate(res.slice(-5), document.querySelector(`.${wrapper}`));
  } catch (error) {
    console.log(error);
  } finally {
    loader.classList.add("hidden!");
  }
};

const urlPaginationHandler = () => {
  const url = new URL(location.href);
  const searchParams = url.searchParams;
  searchParams.set("page", 1);
  history.pushState({}, "", url);
};

const sidebarActiveClassHandler = (allSidebar, activeClass) => {
  allSidebar.forEach((item) => {
    item.addEventListener("click", (link) => {
      document.querySelector(`.${activeClass}`).classList.remove(activeClass);
      link.target.classList.add(activeClass);
    });
  });
};

const removePageFromUrl = () => {
  let url = new URL(location.href);
  url.searchParams.delete("page", url.search.split("=")[2]);
  url.search = url.searchParams.toString();
  history.pushState({}, "", url);
};

window.addEventListener("load", async () => {
  const searchBtnMobile = document.querySelector(".search__btn__mobile");
  searchBtnMobile.addEventListener("click", () => {
    swal({
      content: {
        element: "input",
        attributes: {
          placeholder: "Search songs, artists...",
          type: "text",
        },
      },
    }).then((res) => {
      if (res) {
        let url = new URL(location.href);
        let searchParams = url.searchParams;
        searchParams.set("page", 1);
        url.search = url.searchParams.toString();
        history.pushState({}, "", url);
        urlSearchHandler(res);
        getSearchedMusic();
      }
    });
  });

  menuMobileHandler();
  localStorage.removeItem("playedMusicInLikedPlaylist");
  localStorage.removeItem("playedMusicInUserPlaylist");

  // sidebar active class handler()
  sidebarActiveClassHandler(
    document.querySelectorAll(".sidebar__link"),
    "sidebar__link__header__item--active",
  );
  sidebarActiveClassHandler(
    document.querySelectorAll(".sidebar__link__mobile"),
    "sidebar__link__header__item__mobile--active",
  );

  // made for you handler()
  getingDataLoadingHandler(getAllMusics(), "madefor__you__boxs");

  const likedMobileLink = document.querySelector(".liked__mobile__link");
  const likedleLink = document.querySelector(".liked__link");
  likedMobileLink.addEventListener("click", () => {
    if(isLogin()){
      
      
      removePageFromUrl();
      hideMenuMobileHandler();
      createLikedPlaylistDetails();
    } else{
    
      
      location.replace("login.html")
    }
  });

  likedleLink.addEventListener("click", () => {
    if(isLogin()){
      removePageFromUrl();
      hideMenuMobileHandler();
      createLikedPlaylistDetails();
    } else{
      location.replace("login.html")
    }
  });

  // switch to home page handler()
  const homeLink = document.querySelector(".home__link");
  const homeMobileLink = document.querySelector(".home__mobile__link");
  homeLink.addEventListener("click", () => {
    removePageFromUrl();

    hideMenuMobileHandler();
    insertHomePageToMainPage();
  });
  homeMobileLink.addEventListener("click", () => {
    removePageFromUrl();
    hideMenuMobileHandler();
    insertHomePageToMainPage();
  });

  // switch to explor page handler()
  const exploreLink = document.querySelector(".explore__link");
  const exploreLinkMobile = document.querySelector(".explore__link__mobile");
  if (exploreLinkMobile) {
    exploreLinkMobile.addEventListener("click", () => {
      removePageFromUrl();
      hideMenuMobileHandler();
      const url = new URL(location.href);
      const searchParams = url.searchParams;
      searchParams.set("page", 1);
      history.pushState({}, "", url);
      insertExplorToPage();
    });
  }
  if (exploreLink) {
    exploreLink.addEventListener("click", () => {
      removePageFromUrl();
      urlPaginationHandler();
      insertExplorToPage();
    });
  }

  // switch to library page handler()
  const libraryLink = document.querySelector(".library__link");
  const libraryMobileLink = document.querySelector(".library__mobile__link");
  if (libraryLink) {
    libraryLink.addEventListener("click", () => {
      if (isLogin()) {
        removePageFromUrl();

        urlPaginationHandler();
        insertLibraryToPage();
      } else {
        location.replace("login.html");
      }
    });
  }
  if (libraryMobileLink) {
    libraryMobileLink.addEventListener("click", () => {
      hideMenuMobileHandler();
      if (isLogin()) {
        removePageFromUrl();
        urlPaginationHandler();
        insertLibraryToPage();
      } else {
        location.replace("login.html");
      }
    });
  }

  // switch to profile page handler()
  const profileLink = document.querySelector(".profile__link");
  const profileMobileLink = document.querySelector(".profile__mobile__link");
  if (profileLink) {
    profileLink.addEventListener("click", () => {
      if (isLogin()) {
        removePageFromUrl();

        insertProfilePageToHome();
      } else {
        location.replace("login.html");
      }
    });
  }
  if (profileMobileLink) {
    profileMobileLink.addEventListener("click", () => {
      if (isLogin()) {
        removePageFromUrl();

        hideMenuMobileHandler();
        insertProfilePageToHome();
      } else {
        location.replace("login.html");
      }
    });
  }

  //log out handler

  document.querySelectorAll(".log__out").forEach((item) => {
    item.addEventListener("click", () => {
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
    });
  });
});

const insertHomePageToMainPage = async () => {

  removeUrlParams()
  const mainContent = document.querySelector(".main__content");
  const headerLeft = document.querySelector(".header__left");
  const searchWrapper = document.querySelector(".search__wrapper");
  const searchInput = document.querySelector(".search__input");
  const totalMusicFindedWrapper = document.querySelector(
    ".total__music__finded__wrapper",
  );

  headerLeft.innerHTML = "";
  mainContent.innerHTML = "";
  searchWrapper.classList.add("hidden");
  searchInput.value = "";
  totalMusicFindedWrapper.classList.add("hidden");
  userSerachInputHandler();

  mainContent.insertAdjacentHTML(
    "beforeend",
    `
    <section class="main__banner">
                <div
                  class="header__left flex min-[480]:justify-center min-[480]:items-center h-72 xs:h-52 flex-col-reverse xs:flex-row md:hidden mt-3"
                >
                  <div
                    class="header__left__text w-full xs:w-1/2 text-center xs:text-left"
                  >
                    <p
                      class="inter-bold tracking-wider text-growgreen text-base"
                    >
                      Good afternoon
                    </p>
                    <h2
                      class="inter-bold text-2xl xs:text-3xl pt-3 title-gradient"
                    >
                      Find your next favorite track.
                    </h2>
                  </div>

                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 320 220"
                    fill="none"
                    class="header-svg grow"
                  >
                    <defs>
                      <linearGradient
                        id="neon"
                        x1="65"
                        y1="35"
                        x2="250"
                        y2="190"
                      >
                        <stop stop-color="#A3FF78" />
                        <stop offset="1" stop-color="#43B927" />
                      </linearGradient>

                      <radialGradient id="disc" cx="50%" cy="45%" r="55%">
                        <stop stop-color="#263B29" />
                        <stop offset=".65" stop-color="#101A12" />
                        <stop offset="1" stop-color="#080A09" />
                      </radialGradient>

                      <filter
                        id="glow"
                        x="-100%"
                        y="-100%"
                        width="300%"
                        height="300%"
                      >
                        <feGaussianBlur stdDeviation="7" />
                      </filter>
                    </defs>

                    <!-- Ambient glow -->
                    <circle
                      cx="175"
                      cy="110"
                      r="75"
                      fill="#83EA50"
                      opacity=".12"
                      filter="url(#glow)"
                    />

                    <!-- Vinyl record -->
                    <circle
                      cx="180"
                      cy="110"
                      r="79"
                      fill="url(#disc)"
                      stroke="#426B38"
                      stroke-opacity=".5"
                      stroke-width="1.5"
                    />

                    <circle
                      cx="180"
                      cy="110"
                      r="66"
                      stroke="#83EA50"
                      opacity=".12"
                    />
                    <circle
                      cx="180"
                      cy="110"
                      r="54"
                      stroke="#83EA50"
                      opacity=".1"
                    />
                    <circle
                      cx="180"
                      cy="110"
                      r="40"
                      stroke="#83EA50"
                      opacity=".12"
                    />

                    <circle
                      cx="180"
                      cy="110"
                      r="17"
                      fill="#17251A"
                      stroke="#83EA50"
                      stroke-opacity=".6"
                    />

                    <circle cx="180" cy="110" r="5" fill="#83EA50" />

                    <!-- Headphone glow -->
                    <path
                      d="M111 119V91C111 52 142 29 180 29
           C218 29 249 52 249 91V119"
                      stroke="#83EA50"
                      stroke-width="13"
                      stroke-linecap="round"
                      opacity=".3"
                      filter="url(#glow)"
                    />

                    <!-- Headphone band -->
                    <path
                      d="M111 119V91C111 52 142 29 180 29
           C218 29 249 52 249 91V119"
                      stroke="url(#neon)"
                      stroke-width="8"
                      stroke-linecap="round"
                    />

                    <!-- Left ear cup -->
                    <rect
                      x="98"
                      y="91"
                      width="30"
                      height="67"
                      rx="13"
                      fill="#101B12"
                      stroke="#83EA50"
                      stroke-width="2.5"
                    />

                    <rect
                      x="105"
                      y="100"
                      width="16"
                      height="49"
                      rx="8"
                      fill="#83EA50"
                      opacity=".18"
                    />

                    <!-- Right ear cup -->
                    <rect
                      x="234"
                      y="91"
                      width="30"
                      height="67"
                      rx="13"
                      fill="#101B12"
                      stroke="#83EA50"
                      stroke-width="2.5"
                    />

                    <rect
                      x="241"
                      y="100"
                      width="16"
                      height="49"
                      rx="8"
                      fill="#83EA50"
                      opacity=".18"
                    />

                    <!-- Sound waves -->
                    <g stroke="#83EA50" stroke-width="3" stroke-linecap="round">
                      <path d="M65 91V129" opacity=".35" />
                      <path d="M53 101V119" opacity=".5" />
                      <path d="M277 101V119" opacity=".5" />
                      <path d="M289 91V129" opacity=".35" />
                    </g>

                    <!-- Small highlights -->
                    <circle cx="180" cy="18" r="3" fill="#83EA50" />
                    <circle
                      cx="290"
                      cy="65"
                      r="2"
                      fill="#83EA50"
                      opacity=".6"
                    />
                    <circle
                      cx="69"
                      cy="158"
                      r="2"
                      fill="#83EA50"
                      opacity=".5"
                    />
                  </svg>
                </div>
                <div class="swipper__wrapper hidden md:inline md:mt-3">
                  <div class="swiper mySwiper relative">
                    <div class="swiper-wrapper">
                      <div class="swiper-slide">
                        <img src="img/banner1.jpg" alt="" />
                      </div>
                      <div class="swiper-slide">
                        <img src="img/banner2 (1).jpg" alt="" />
                      </div>
                      <div class="swiper-slide">
                        <img src="img/banner3.jpg" alt="" />
                      </div>
                      <div class="swiper-slide">
                        <img src="img/banner4.jpg" alt="" />
                      </div>
                    </div>
                    <div
                      class="swiper-pagination pagination__back flex items-center justify-center"
                    ></div>

                    <div
                      class="slider__btns absolute bottom-3 right-4 z-50 flex items-center gap-3 px-5"
                    >
                      <div
                        class="swiper-button-next-custom swiper-button-custom transition-colors"
                      >
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke-width="1.5"
                          stroke="currentColor"
                          class="size-7 text-neongreen"
                        >
                          <path
                            stroke-linecap="round"
                            stroke-linejoin="round"
                            d="M15.75 19.5 8.25 12l7.5-7.5"
                          />
                        </svg>
                      </div>
                      <div
                        class="swiper-button-prev-custom swiper-button-custom transition-colors"
                      >
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke-width="1.5"
                          stroke="currentColor"
                          class="size-7 text-neongreen"
                        >
                          <path
                            stroke-linecap="round"
                            stroke-linejoin="round"
                            d="m8.25 4.5 7.5 7.5-7.5 7.5"
                          />
                        </svg>
                      </div>
                    </div>
                  </div>
                </div>
              </section>

              <section class="madefor__you">
                <div
                  class="madefor__you__header mt-3 mb-5 flex items-center justify-between"
                >
                  <h2 class="inter-bold title-gradient text-xl xs:text-2xl">
                    Made for you
                  </h2>
                  
                </div>
                <div
                  class="madefor__you__boxs  grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3.5 sm:gap-3 xl:gap-3 2xl:gap-5 pb-30"
                ></div>
              </section>
  `,
  );

  headerLeft.insertAdjacentHTML(
    "beforeend",
    `
    <p class="inter-bold tracking-wider text-growgreen text-base">
                  Good afternoon
                </p>
                <h2
                  class="inter-bold text-[22px] lg:text-3xl pt-3 title-gradient"
                >
                  Find your next favorite track.
                </h2>
    
  `,
  );

  const loader = document.querySelector(".loader-wrapper");
  loader.classList.remove("hidden!");

  try {
    const musics = await getAllMusics();
    addMusicHTMLTemplate(
      musics.slice(-5),
      document.querySelector(".madefor__you__boxs"),
    );
  } finally {
    loader.classList.add("hidden!");
  }

  const swiperW = document.querySelector(".mySwiper");
  if (swiperW) {
    const swiper = new Swiper(".mySwiper", {
      navigation: {
        nextEl: ".swiper-button-prev-custom",
        prevEl: ".swiper-button-next-custom ",
      },
      loop: true,
      autoplay: {
        delay: 2000,
        disableOnInteraction: false,
      },
      pagination: {
        el: ".swiper-pagination",
      },
    });
  }
};

window.insertExplorToPage = async () => {
  const loader = document.querySelector(".loader-wrapper");
  loader.classList.remove("hidden!");
  try {
    const musics = await getAllMusics();
    const mainContent = document.querySelector(".main__content");
    mainContent.innerHTML = "";
    removeSearchedInputDataFromPages();
    mainContent.insertAdjacentHTML(
      "beforeend",
      `
    <section class="main__banner">
            <div
              class="playlist__banner w-full flex items-center sm:justify-between flex-col-reverse sm:flex-row p-5 xl:px-10 h-91 section__style mt-5"
            >
              <div class="playlist__banner__left text-center sm:text-left">
                <h2
                  class="title-gradient text-3xl xs:text-4xl lg:text-5xl xl:text-6xl inter-bold"
                >
                  Musics
                </h2>
                <p
                  class="pt-2.5 xs:pt-6 text-xl xs:text-2xl lg:text-3xl xl:text-4xl text-white/70 inter-medium"
                >
                  All musics in one place.
                </p>
              </div>
              <div
                class="playlist__banner__right grow sm:grow-0 w-[96%] sm:w-1/2"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 320 220"
                  fill="none"
                >
                  <defs>
                    <linearGradient
                      id="musicNeon"
                      x1="70"
                      y1="40"
                      x2="250"
                      y2="180"
                    >
                      <stop offset="0%" stop-color="#D9FF75" />
                      <stop offset="50%" stop-color="#8BFF3D" />
                      <stop offset="100%" stop-color="#39E86B" />
                    </linearGradient>

                    <filter
                      id="musicGlow"
                      x="-50%"
                      y="-50%"
                      width="200%"
                      height="200%"
                    >
                      <feGaussianBlur stdDeviation="5" result="blur" />
                      <feMerge>
                        <feMergeNode in="blur" />
                        <feMergeNode in="SourceGraphic" />
                      </feMerge>
                    </filter>

                    <linearGradient id="musicFill" x1="0" y1="0" x2="1" y2="1">
                      <stop
                        offset="0%"
                        stop-color="#39FF76"
                        stop-opacity="0.24"
                      />
                      <stop
                        offset="100%"
                        stop-color="#39FF76"
                        stop-opacity="0.04"
                      />
                    </linearGradient>
                  </defs>

                  <!-- Background glow -->
                  <circle
                    cx="160"
                    cy="110"
                    r="85"
                    fill="#39FF76"
                    opacity="0.05"
                  />

                  <!-- Outer sound wave -->
                  <path
                    d="M42 112
       C42 70 76 35 118 35
       M202 35
       C244 35 278 70 278 112
       C278 154 244 189 202 189"
                    stroke="url(#musicNeon)"
                    stroke-width="2"
                    stroke-linecap="round"
                    opacity="0.4"
                  />

                  <!-- Music library illustration -->
                  <g transform="rotate(-7 160 110)">
                    <rect
                      x="83"
                      y="42"
                      width="154"
                      height="136"
                      rx="24"
                      fill="url(#musicFill)"
                      stroke="url(#musicNeon)"
                      stroke-width="2.5"
                    />

                    <!-- Music note -->
                    <g
                      filter="url(#musicGlow)"
                      stroke="url(#musicNeon)"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    >
                      <path
                        d="M151 72 V116
           C151 128 136 135 126 127
           C116 119 125 106 139 107
           C144 107 148 110 151 113"
                        stroke-width="6"
                      />
                      <path d="M151 72 L190 62 V105" stroke-width="6" />
                      <path
                        d="M190 105
           C190 117 175 124 165 116
           C155 108 164 95 178 96
           C183 96 187 99 190 102"
                        stroke-width="6"
                      />
                    </g>

                    <!-- Music list lines -->
                    <g stroke="#D9FF75" stroke-width="5" stroke-linecap="round">
                      <path d="M105 146 H145" opacity="0.9" />
                      <path d="M105 158 H165" opacity="0.65" />
                    </g>

                    <!-- Play button -->
                    <circle
                      cx="201"
                      cy="145"
                      r="17"
                      fill="url(#musicNeon)"
                      filter="url(#musicGlow)"
                    />
                    <path d="M196 136 L209 145 L196 154 Z" fill="#071509" />
                  </g>

                  <!-- Equalizer left -->
                  <g
                    stroke="#8BFF3D"
                    stroke-width="5"
                    stroke-linecap="round"
                    filter="url(#musicGlow)"
                  >
                    <path d="M48 100 V126" />
                    <path d="M61 87 V139" />
                    <path d="M74 108 V126" />
                  </g>

                  <!-- Equalizer right -->
                  <g
                    stroke="#D9FF75"
                    stroke-width="5"
                    stroke-linecap="round"
                    filter="url(#musicGlow)"
                  >
                    <path d="M246 78 V111" />
                    <path d="M259 64 V126" />
                    <path d="M272 91 V111" />
                  </g>
                </svg>
              </div>
            </div>
          </section>

          <section class="musics">
            <div class="musics__header mt-9 mb-5 flex items-center gap-2">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="currentColor"
                class="size-6 text-neongreen"
              >
                <path
                  fill-rule="evenodd"
                  d="M19.952 1.651a.75.75 0 0 1 .298.599V16.303a3 3 0 0 1-2.176 2.884l-1.32.377a2.553 2.553 0 1 1-1.403-4.909l2.311-.66a1.5 1.5 0 0 0 1.088-1.442V6.994l-9 2.572v9.737a3 3 0 0 1-2.176 2.884l-1.32.377a2.553 2.553 0 1 1-1.402-4.909l2.31-.66a1.5 1.5 0 0 0 1.088-1.442V5.25a.75.75 0 0 1 .544-.721l10.5-3a.75.75 0 0 1 .658.122Z"
                  clip-rule="evenodd"
                />
              </svg>

              <h2 class="inter-bold title-gradient text-xl xs:text-2xl">
                Musics
              </h2>
            </div>
            <div
              class="musics__boxs grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3.5 sm:gap-3 xl:gap-3 2xl:gap-5 pb-7"
            >
             
            </div>
            <div
              class="pagination__wrapper pb-30 text-neongreen w-full flex items-center justify-center gap-2"
            >
            </div>
          </section>
    
  `,
    );
    const paginationWrapper = document.querySelector(".pagination__wrapper");

    const slicedMusic = paginatioHandler(
      paginationWrapper,
      musics,
      10,
      getUrlParams("page"),
    );
    addMusicHTMLTemplate(slicedMusic, document.querySelector(".musics__boxs"));

    paginationWrapper.addEventListener("click", (event) => {
  const button = event.target.closest(".pagination__btn");
        if (!button) return;

  window.scrollTo(0, 0);

  let url = new URL(location.href);
  url.searchParams.set("page", button.dataset.page);

  history.pushState({}, "", url);

  const slicedMusic = paginatioHandler(
    paginationWrapper,
    musics,
    10,
    getUrlParams("page"),
  );

  addMusicHTMLTemplate(
    slicedMusic,
    document.querySelector(".musics__boxs"),
  );
});
   
  } finally {
    loader.classList.add("hidden!");
  }
};

window.insertLibraryToPage = async () => {
  const mainContent = document.querySelector(".main__content");
  mainContent.innerHTML = "";
  removeSearchedInputDataFromPages();
  userSerachInputHandler();
  mainContent.insertAdjacentHTML(
    "beforeend",
    `
     <section class="main__banner">
            <div
              class="playlist__banner w-full flex items-center sm:justify-between flex-col-reverse sm:flex-row p-5 xl:px-10 h-91 section__style mt-5"
            >
              <div class="playlist__banner__left text-center sm:text-left">
                <h2
                  class="title-gradient text-3xl xs:text-4xl lg:text-5xl xl:text-6xl inter-bold"
                >
                  Your Playlists
                </h2>
                <p
                  class="pt-2.5 xs:pt-6 text-xl xs:text-2xl lg:text-3xl xl:text-4xl text-white/70 inter-medium"
                >
                  All your playlists in one place.
                </p>
              </div>
              <div
                class="playlist__banner__right grow sm:grow-0 w-[96%] sm:w-1/2"
              >
                <svg
                  viewBox="0 0 240 160"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <defs>
                    <linearGradient
                      id="playlistGradient"
                      x1="0"
                      y1="0"
                      x2="1"
                      y2="1"
                    >
                      <stop stop-color="#83EA50" />
                      <stop offset="1" stop-color="#168C42" />
                    </linearGradient>
                  </defs>

                  <circle
                    cx="120"
                    cy="80"
                    r="67"
                    stroke="#83EA50"
                    opacity=".12"
                  />

                  <g transform="rotate(-8 115 80)">
                    <rect
                      x="57"
                      y="24"
                      width="112"
                      height="119"
                      rx="13"
                      fill="#10251A"
                      stroke="#83EA50"
                      stroke-opacity=".6"
                    />

                    <rect
                      x="68"
                      y="36"
                      width="90"
                      height="49"
                      rx="7"
                      fill="url(#playlistGradient)"
                      opacity=".18"
                    />

                    <path
                      d="M78 68 Q91 45 103 64 T130 57 T149 54"
                      stroke="#83EA50"
                      stroke-width="2"
                    />

                    <path
                      d="M78 98H111M78 110H105M78 122H115"
                      stroke="#83EA50"
                      stroke-width="3"
                      stroke-linecap="round"
                    />

                    <circle cx="143" cy="105" r="13" fill="#83EA50" />
                    <path d="M140 98V112L150 105Z" fill="#09200F" />
                  </g>

                  <g stroke="#83EA50" stroke-width="2.5" stroke-linecap="round">
                    <path d="M184 55V35M194 55V25M204 55V43M214 55V31" />
                    <path d="M25 92V78M35 92V65M45 92V82" />
                  </g>
                </svg>
              </div>
            </div>
          </section>

          <section class="playlist">
            <div class="playlist__header mt-9 mb-5 flex items-center gap-2">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 48 48"
                fill="none"
                class="size-8"
              >
                <g stroke="#75F05B" stroke-width="3" stroke-linecap="round">
                  <path d="M6 12H25" />
                  <path d="M6 21H21" />
                  <path d="M6 30H15" />
                </g>

                <g transform="rotate(12 30 24)">
                  <path
                    d="M35 14V31"
                    stroke="#75F05B"
                    stroke-width="3"
                    stroke-linecap="round"
                  />

                  <ellipse
                    cx="30.5"
                    cy="34"
                    rx="5"
                    ry="3.5"
                    transform="rotate(-25 30.5 34)"
                    fill="#75F05B"
                  />
                </g>
              </svg>

              <h2 class="inter-bold title-gradient text-xl xs:text-2xl">
                Your Playlists
              </h2>
            </div>
            <div
              class="playlist__boxs mb-10 grid gap-5 lg:gap-10 grid-cols-2 md:grid-cols-4 *:hover:-translate-y-2 *:transition-all"
            >
            </div>
            <div
              class="pagination__wrapper pb-30 text-neongreen w-full flex items-center justify-center gap-2"
            >
             
            </div>
          </section>
    
  `,
  );
  loaderHandler(getUserPlayLists(), "playlist__boxs");
  getUserPlayLists().then((res) => {
    if (res.length) {
    const paginationWrapper = document.querySelector(".pagination__wrapper");

     paginationWrapper.addEventListener("click", (event) => {
  const button = event.target.closest(".pagination__btn");
      if (!button) return;
    
  window.scrollTo(0, 0);

   let url = new URL(location.href);
  url.searchParams.set("page", button.dataset.page);
  history.pushState({}, "", url);
 const slicedPlayList = paginatioHandler(
            document.querySelector(".pagination__wrapper"),
            res,
            4,
            getUrlParams("page"),
            "playlist.html",
          );
          addPlayListHTMLTemplate(
            slicedPlayList,
            document.querySelector(".playlist__boxs"),
          );
})} else {
      swal({
        title: "No playlists found!",
        text: "You don't have any playlists yet. Create your first playlist to get started.",
        icon: "warning",
        className: "sonora-warning",
        Button: ["Create Playlist"],
      }).then((res) => {
        insertProfilePageToHome();
      });
    }
  });
};

const loaderHandler = async (data, wrapper) => {
  const loader = document.querySelector(".loader-wrapper");
  loader.classList.remove("hidden!");
  try {
    const slicedData = paginatioHandler(
      document.querySelector(".pagination__wrapper"),
      await data,
      4,
      getUrlParams("page"),
      "playlist.html",
    );
    addPlayListHTMLTemplate(slicedData, document.querySelector(`.${wrapper}`));
  } catch (er) {
    console.log(er);
  } finally {
    loader.classList.add("hidden!");
  }
};

window.insertProfilePageToHome = async () => {
  removeSearchedInputDataFromPages();
  hidePlayList();
  const mainContent = document.querySelector(".main__content");

  mainContent.innerHTML = "";
  mainContent.insertAdjacentHTML(
    "beforeend",
    `
     <section class="profile">
            <div
              class="profile__infos section__style relative w-full rounded-2xl py-8 px-1 lg:px-4 flex items-center justify-between flex-col md:flex-row gap-y-2 text-center md:text-left mt-5"
            >
              <div
                class="profile__infos__left flex items-center flex-col md:flex-row gap-2 lg:gap-7"
              >
                <div class="profile__img size-32 lg:w-32 overflow-hidden rounded-full border-neongreen shadow-[0_0_10px_rgba(131,234,80,0.15),0_0_25px_rgba(131,234,80,0.12),0_0_45px_rgba(131,234,80,0.06)]">
                  <img
                    src=""
                    class="user__cover size-full object-cover "
                    alt=""
                  />
                </div>
                <div class="profile__text">
                  <div class="profile__text__name__email">
                    <h2
                      class="user__name title-gradient text-4xl inter-bold tracking-wider"
                    >
                      
                    </h2>
                    <p class="user__email text-gray-300 text-lg">
                      
                    </p>
                  </div>
                  <div
                    class="profile__text__infos flex items-center flex-wrap justify-center gap-4 lg:gap-10 border-t border-[rgba(131,234,80,0.2)] mt-2 pt-2"
                  >
                    

                    <div class="user__library flex items-center">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 24 24"
                        fill="currentColor"
                        class="size-10 text-neongreen drop-shadow-[0_0_6px_rgba(131,234,80,0.7)] border-r border-neongreen pr-2"
                      >
                        <path
                          fill-rule="evenodd"
                          d="M2.625 6.75a1.125 1.125 0 1 1 2.25 0 1.125 1.125 0 0 1-2.25 0Zm4.875 0A.75.75 0 0 1 8.25 6h12a.75.75 0 0 1 0 1.5h-12a.75.75 0 0 1-.75-.75ZM2.625 12a1.125 1.125 0 1 1 2.25 0 1.125 1.125 0 0 1-2.25 0ZM7.5 12a.75.75 0 0 1 .75-.75h12a.75.75 0 0 1 0 1.5h-12A.75.75 0 0 1 7.5 12Zm-4.875 5.25a1.125 1.125 0 1 1 2.25 0 1.125 1.125 0 0 1-2.25 0Zm4.875 0a.75.75 0 0 1 .75-.75h12a.75.75 0 0 1 0 1.5h-12a.75.75 0 0 1-.75-.75Z"
                          clip-rule="evenodd"
                        />
                      </svg>

                      <div class="pl-3">
                        <h2
                          class="library__count text-lg text-white inter-bold"
                        >
                          
                        </h2>
                        <p class="text-gray-300 text-base">Playlists</p>
                      </div>
                    </div>

                    <div class="user__liked flex items-center">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 24 24"
                        fill="currentColor"
                        class="size-10 text-neongreen drop-shadow-[0_0_6px_rgba(131,234,80,0.7)] border-r border-neongreen pr-2"
                      >
                        <path
                          d="m11.645 20.91-.007-.003-.022-.012a15.247 15.247 0 0 1-.383-.218 25.18 25.18 0 0 1-4.244-3.17C4.688 15.36 2.25 12.174 2.25 8.25 2.25 5.322 4.714 3 7.688 3A5.5 5.5 0 0 1 12 5.052 5.5 5.5 0 0 1 16.313 3c2.973 0 5.437 2.322 5.437 5.25 0 3.925-2.438 7.111-4.739 9.256a25.175 25.175 0 0 1-4.244 3.17 15.247 15.247 0 0 1-.383.219l-.022.012-.007.004-.003.001a.752.752 0 0 1-.704 0l-.003-.001Z"
                        />
                      </svg>

                      <div class="pl-3">
                        <h2 class="liked__count text-lg text-white inter-bold">
                          247
                        </h2>
                        <p class="text-gray-300 text-base">Liked Songs</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div class="profile__infos__right">
                <a
                  href="#"
                  onclick="insertEditPageToMainPage()"
                  class="flex items-center gap-3 text-white inter-bold hover:bg-darkgreen/10 transition-colors section__style px-3 py-2"
                  >Edit Profile
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    class="size-4"
                  >
                    <path
                      d="M21.731 2.269a2.625 2.625 0 0 0-3.712 0l-1.157 1.157 3.712 3.712 1.157-1.157a2.625 2.625 0 0 0 0-3.712ZM19.513 8.199l-3.712-3.712-12.15 12.15a5.25 5.25 0 0 0-1.32 2.214l-.8 2.685a.75.75 0 0 0 .933.933l2.685-.8a5.25 5.25 0 0 0 2.214-1.32L19.513 8.2Z"
                    />
                  </svg>
                </a>
              </div>
            </div>
          </section>
          <div
            class="liked__playlist__wrapper flex justify-between w-full gap-2 xl:gap-11 mt-6 pb-30"
          >
            <section class="playlist grow w-[78%]">
              <div
                class="playlist__wrapper w-full section__style grow py-5 px-2 sm:px-6"
              >
                <div class="liked__header flex items-center justify-between">
                  <div
                    class="playlist__header__left flex items-center gap-1 xl:gap-3"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 48 48"
                      fill="none"
                      class="size-10 drop-shadow-[0_0_6px_rgba(131,234,80,0.7)]"
                    >
                      <g
                        stroke="#75F05B"
                        stroke-width="3"
                        stroke-linecap="round"
                      >
                        <path d="M6 12H25"></path>
                        <path d="M6 21H21"></path>
                        <path d="M6 30H15"></path>
                      </g>

                      <g transform="rotate(12 30 24)">
                        <path
                          d="M35 14V31"
                          stroke="#75F05B"
                          stroke-width="3"
                          stroke-linecap="round"
                        ></path>

                        <ellipse
                          cx="30.5"
                          cy="34"
                          rx="5"
                          ry="3.5"
                          transform="rotate(-25 30.5 34)"
                          fill="#75F05B"
                        ></ellipse>
                      </g>
                    </svg>

                    <h2 class="text-lg xl:text-2xl text-white inter-medium">
                      My Playlist
                    </h2>
                  </div>
                 
                </div>

                
                <div class="playlist__content flex gap-5 mt-5">
                  <!-- play list wrapper  -->
                  <div
                    class="playlist__form w-full sm:w-[40%] h-[375px] shadow-[0_0_6px_rgba(131,234,80,0.7)] rounded-2xl border-2 border-dashed border-neongreen text-center"
                  >

                    <form class="create__playlist__form">
                      <div class="form__content py-7">
                        <div
                          class="form__icon border-3 border-neongreen size-11 mx-auto flex items-center justify-center rounded-full shadow-[0_0_6px_rgba(131,234,80,0.7)] mb-2"
                        >
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            viewBox="0 0 24 24"
                            fill="currentColor"
                            class="size-7 text-neongreen drop-shadow-[0_0_6px_rgba(131,234,80,0.7)]"
                          >
                            <path
                              fill-rule="evenodd"
                              d="M12 3.75a.75.75 0 0 1 .75.75v6.75h6.75a.75.75 0 0 1 0 1.5h-6.75v6.75a.75.75 0 0 1-1.5 0v-6.75H4.5a.75.75 0 0 1 0-1.5h6.75V4.5a.75.75 0 0 1 .75-.75Z"
                              clip-rule="evenodd"
                            />
                          </svg>
                        </div>
                        <div class="form__text space-y-2">
                          <h2 class="text-white text-lg inter-medium">
                            Craete Playlist
                          </h2>
                          <label>
                            <h2 class="text-gray-300 inter-medium">
                              Give your playlist name...
                            </h2>
                            <input
                              type="text"
                              class="w-[80%] pl-2 py-2 mt-2 inter-medium rounded-4xl outline-0 section__style text-white placeholder:text-white"
                              id="user-playlist-name"
                              placeholder="Playlist Name..."
                            />
                          </label>
                          <label>
                            <h2 class="text-white text-sm inter-medium mt-2">
                              Give your playlist cover...
                            </h2>
                            <input
                              type="file"
                              class="section__style text-white pl-2 py-2 mt-2 rounded-4xl w-[80%]"
                              id="user-cover-selected"
                            />
                          </label>
                         
                          <button type="submit" class="rounded-4xl cursor-pointer my-3 py-2 px-6 inter-bold section__style text-white form-btn">Create Playlist</button>
                        </div>
                      </div>
                    </form>
                  </div>
                  <div
                    class="playlist__boxs playlist__profile__boxs w-[60%] grid-cols-2 gap-2 hidden sm:grid"
                  >
                    
                  </div>
                </div>
              </div>
            </section>

            <section class="liked grow w-[30%] xl:w-[50%] hidden lg:inline">
              <div
                class="liked__wrapper w-full section__style grow py-5 px-2 xl:px-6"
              >
                <div class="liked__header flex items-center justify-between">
                  <div
                    class="playlist__header__left flex items-center gap-1 xl:gap-3"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      class="hidden xl:inline size-7 xl:size-11 text-neongreen drop-shadow-[0_0_6px_rgba(131,234,80,0.7)]"
                    >
                      <path
                        d="m11.645 20.91-.007-.003-.022-.012a15.247 15.247 0 0 1-.383-.218 25.18 25.18 0 0 1-4.244-3.17C4.688 15.36 2.25 12.174 2.25 8.25 2.25 5.322 4.714 3 7.688 3A5.5 5.5 0 0 1 12 5.052 5.5 5.5 0 0 1 16.313 3c2.973 0 5.437 2.322 5.437 5.25 0 3.925-2.438 7.111-4.739 9.256a25.175 25.175 0 0 1-4.244 3.17 15.247 15.247 0 0 1-.383.219l-.022.012-.007.004-.003.001a.752.752 0 0 1-.704 0l-.003-.001Z"
                      />
                    </svg>
                    <h2
                      class="text-base lg:text-lg xl:text-2xl text-white inter-medium"
                    >
                     Liked Songs
                    </h2>
                  </div>
                 
                </div>
                <div
                  class="liked__boxs divide-y divide-white/5 space-y-2 mt-2 *:hover:translate-x-1 *:transition-all *:cursor-pointer"
                >
                </div>
              </div>
            </section>
          </div>  
    
    
  `,
  );

  const seeAllPlaylist = document.querySelector(".see__all__playlist");
  const seeAllLiked = document.querySelector(".see__all__liked");

  if (seeAllPlaylist) {
    seeAllPlaylist.addEventListener("click", () => {
      const url = new URL(location.href);
      const searchParams = url.searchParams;

      searchParams.set("page", 1);
      history.pushState({}, "", url);
      insertLibraryToPage();
    });
  }

  const loader = document.querySelector(".loader-wrapper");

  try {
    loader.classList.remove("hidden!");
    let userPlaylist = await getUserPlayLists();
    addPlayListHTMLTemplate(
      userPlaylist.slice(-4),
      document.querySelector(".playlist__boxs"),
    );
    const libraryCount = document.querySelector(".library__count");
    libraryCount.innerHTML = userPlaylist.length;
    let userLikedMusics = await getLikedMusics();

    const likedCount = document.querySelector(".liked__count");
    likedCount.innerHTML = userLikedMusics.total;
    createLikedBoxInProfile(
      document.querySelector(".liked__boxs"),
      userLikedMusics.songs.slice(0, 5),
    );
  } finally {
    loader.classList.add("hidden!");
  }

  let cover = "https://placehold.co/600x600/101510/9cff57?text=My+Playlist";
  const formBtn = document.querySelector(".form-btn");
  const createPlaylistForm = document.querySelector(".create__playlist__form");
  const userCover = document.querySelector("#user-cover-selected");

  userCover.addEventListener("change", (event) => {
    cover = event.target.files[0];
  });

  createPlaylistForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    createUserPlayList(cover);
  });

  if (isLogin()) {
    const userName = document.querySelector(".user__name");
    const userEmail = document.querySelector(".user__email");
    const userCover = document.querySelector(".user__cover");

    getCurrentUserInfos().then((user) => {
      userName.innerHTML = user.user.username;
      userEmail.innerHTML = user.user.email;
      userCover.setAttribute(
        "src",
        `${user.user.avatar.startsWith("https") ? `${user.user.avatar}` : `https://sonora-backend-ueoc.onrender.com${user.user.avatar}`}`,
      );
    });
    menuMobileHandler();
  } else {
  }
  if (seeAllLiked) {
    seeAllLiked.addEventListener("click", () => {
      createLikedPlaylistDetails();
    });
  }
};

const createUserPlayList = async (cover) => {
  const userPlaylistName = document.querySelector("#user-playlist-name");

  if (userPlaylistName.value === "") {
    swal({
      title: "Playlist Name Required",
      text: "Please enter a name for your playlist.",
      icon: "error",
      className: "sonora-error",
    });
  } else {
    const formData = new FormData();
    formData.append("title", userPlaylistName.value);
    formData.append("description", "Songs for late nights");
    formData.append("cover", cover);
    const loader = document.querySelector(".loader-wrapper");
    loader.classList.remove("hidden!");
    try {
      const data = await fetch(
        "https://sonora-backend-ueoc.onrender.com/api/playlists",
        {
          method: "POST",
          headers: {
            Authorization: `Bearer ${getTokenFromLocalStorage("userToken")}`,
          },
          body: formData,
        },
      );
      const result = await data.json();
      if (result.success) {
        const userCover = document.querySelector("#user-cover-selected");
        let cover = "https://placehold.co/600x600/101510/9cff57?text=My+Playlist";

        userCover.value=""
        userPlaylistName.value = "";
        swal({
          timer: 2500,
          title: "Success",
          text: "Your playlist created successfuly.",
          icon: "success",
          className: "sonora-success",
        }).then(async (res) => {
          loader.classList.remove("hidden!");

          try {
            const userPlaylist = await getUserPlayLists();
            addPlayListHTMLTemplate(
              userPlaylist.slice(-4),
              document.querySelector(".playlist__boxs"),
            );
          } finally {
            loader.classList.add("hidden!");
          }
        });
      }
    } finally {
      loader.classList.add("hidden!");
    }

    window.addEventListener("load", () => {});
  }
};

const createLikedPlaylistDetails = async () => {
  const mainContent = document.querySelector(".main__content");
    const loader = document.querySelector(".loader-wrapper");
    loader.classList.remove("hidden!");
    try{
      const likedMusics = await getLikedPlaylistDetails()
      insertPlaylistDetails(likedMusics);
    if (likedMusics.songs.length) {
      addPlayListDetailsTableItems(
        likedMusics.songs,
        document.querySelector(".table__body"),
      );
    }
    const tableRow = document.querySelectorAll(".table__row");

    playlistDetailsTimeManager(
      likedMusics.songs,
      document.querySelector(".playlist__total__minute"),
      document.querySelector(".playlist__total__hour"),
    );

    playMusicStateInPlaylistHandler(
      tableRow,
      likedMusics.songs,
      "playedMusicInLikedPlaylist",
      "playedMusicInUserPlaylist",
    );

    } finally{
    loader.classList.add("hidden!");
      
    }
};

const playMusicStateInPlaylistHandler = (
  tableRow,
  songs,
  playlistType,
  otherPlaylist,
) => {
  let findPlayedMusicIndex;

  tableRow.forEach((item, index) => {
    item.addEventListener("click", (event) => {
      localStorage.removeItem(otherPlaylist);
      localStorage.setItem(playlistType, index + 1);
      if (document.querySelector(".palylist__active")) {
        document
          .querySelector(".palylist__active")
          .classList.remove("palylist__active");
      }
      item.classList.add("palylist__active");
    });
  });
  findPlayedMusicIndex = songs.findIndex((item, index) => {
    return index + 1 == localStorage.getItem(playlistType);
  });
  if (findPlayedMusicIndex != -1) {
    tableRow[findPlayedMusicIndex].classList.add("palylist__active");
  }
};

const removeSearchedInputDataFromPages = () => {
  const searchWrapper = document.querySelector(".search__wrapper");
  const searchInput = document.querySelector(".search__input");
  const totalMusicFindedWrapper = document.querySelector(
    ".total__music__finded__wrapper",
  );
  searchWrapper.classList.add("hidden");
  searchInput.value = "";
  totalMusicFindedWrapper.classList.add("hidden");
  userSerachInputHandler();
};

window.insertEditPageToMainPage = () => {
  removeSearchedInputDataFromPages();
  const mainContent = document.querySelector(".main__content");
  const headerLeftWrapper = document.querySelector(".header__left");
  headerLeftWrapper.innerHTML = "";
  mainContent.innerHTML = "";

  mainContent.insertAdjacentHTML(
    "beforeend",
    `
     <div
            class="liked__playlist__wrapper flex justify-between flex-col xs:flex-row  w-full gap-2 xl:gap-11 mt-6 pb-20"
          >
            <div
              class="edit__form__wrapper section__style w-full lg:w-[60%] px-3 py-3"
            >
              <form onclick>
                <div class="form__header flex items-center gap-2">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    class="size-8 text-neongreen"
                  >
                    <path
                      d="M21.731 2.269a2.625 2.625 0 0 0-3.712 0l-1.157 1.157 3.712 3.712 1.157-1.157a2.625 2.625 0 0 0 0-3.712ZM19.513 8.199l-3.712-3.712-8.4 8.4a5.25 5.25 0 0 0-1.32 2.214l-.8 2.685a.75.75 0 0 0 .933.933l2.685-.8a5.25 5.25 0 0 0 2.214-1.32l8.4-8.4Z"
                    />
                    <path
                      d="M5.25 5.25a3 3 0 0 0-3 3v10.5a3 3 0 0 0 3 3h10.5a3 3 0 0 0 3-3V13.5a.75.75 0 0 0-1.5 0v5.25a1.5 1.5 0 0 1-1.5 1.5H5.25a1.5 1.5 0 0 1-1.5-1.5V8.25a1.5 1.5 0 0 1 1.5-1.5h5.25a.75.75 0 0 0 0-1.5H5.25Z"
                    />
                  </svg>
                  <div class="form__header__text text-white">
                    <h2 class="text-2xl inter-bold">Edit Infos</h2>
                    <p class="inter-medium pb-1.5">
                      Change your profile details below
                    </p>
                  </div>
                </div>

                <div class="user__name__email flex-col md:flex-row flex items-center gap-2">
                  <div class="full-name w-full md:w-1/2 mb-3 md:mb-0">
                    <label>
                      <p class="text-white inter-medium">User Name</p>
                      <div
                        class="w-full section__style rounded-lg! flex items-center pl-1"
                      >
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          viewBox="0 0 24 24"
                          fill="currentColor"
                          class="size-6 border-r border-white/5 text-white/50"
                        >
                          <path
                            fill-rule="evenodd"
                            d="M7.5 6a4.5 4.5 0 1 1 9 0 4.5 4.5 0 0 1-9 0ZM3.751 20.105a8.25 8.25 0 0 1 16.498 0 .75.75 0 0 1-.437.695A18.683 18.683 0 0 1 12 22.5c-2.786 0-5.433-.608-7.812-1.7a.75.75 0 0 1-.437-.695Z"
                            clip-rule="evenodd"
                          />
                        </svg>

                        <input
                          type="text"
                          id="user-name"
                          class="w-[80%] inter-medium h-full p-3 outline-none text-white"
                          value="Stiven"
                        />
                      </div>
                    </label>
                  </div>

                  <div class="full-name w-full md:w-1/2">
                    <label>
                      <p class="text-white inter-medium">Email</p>
                      <div
                        class="w-full section__style rounded-lg! flex items-center pl-1"
                      >
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          viewBox="0 0 24 24"
                          fill="currentColor"
                          class="size-6 border-r border-white/5 text-white/50"
                        >
                          <path
                            d="M1.5 8.67v8.58a3 3 0 0 0 3 3h15a3 3 0 0 0 3-3V8.67l-8.928 5.493a3 3 0 0 1-3.144 0L1.5 8.67Z"
                          />
                          <path
                            d="M22.5 6.908V6.75a3 3 0 0 0-3-3h-15a3 3 0 0 0-3 3v.158l9.714 5.978a1.5 1.5 0 0 0 1.572 0L22.5 6.908Z"
                          />
                        </svg>

                        <input
                          type="text"
                          id="user-email"
                          class="w-[80%] inter-medium h-full p-3 outline-none text-white"
                          value="stiven@gmail.com"
                        />
                      </div>
                    </label>
                  </div>
                </div>

                <div class="my-4">
                  <label>
                    <p class="inter-medium text-white">Upload Avatar</p>
                    <div
                      class="user__select__file__wrapper mt-2 md:w-[60%] rounded-2xl h-[250px] border border-dashed border-white/10 flex items-center justify-center flex-col py-3"
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 24 24"
                        fill="currentColor"
                        class="size-8 text-white"
                      >
                        <path
                          fill-rule="evenodd"
                          d="M1.5 6a2.25 2.25 0 0 1 2.25-2.25h16.5A2.25 2.25 0 0 1 22.5 6v12a2.25 2.25 0 0 1-2.25 2.25H3.75A2.25 2.25 0 0 1 1.5 18V6ZM3 16.06V18c0 .414.336.75.75.75h16.5A.75.75 0 0 0 21 18v-1.94l-2.69-2.689a1.5 1.5 0 0 0-2.12 0l-.88.879.97.97a.75.75 0 1 1-1.06 1.06l-5.16-5.159a1.5 1.5 0 0 0-2.12 0L3 16.061Zm10.125-7.81a1.125 1.125 0 1 1 2.25 0 1.125 1.125 0 0 1-2.25 0Z"
                          clip-rule="evenodd"
                        />
                      </svg>
                      <p class="inter-medium text-white">
                        Click to upload new Avatar
                      </p>
                      <p class="inter-medium text-white/50">SVG,PNG or JPG</p>
                    </div>
                    <input type="file" class="hidden user__selected__avatar" />
                  </label>
                </div>

                

                <button
                  class="form-btn w-full rounded-4xl flex items-center justify-center gap-1.5 bg-neongreen mt-10 py-2 inter-bold shadow-[0_0_6px_rgba(131,234,80,0.7)] cursor-pointer"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    class="size-6"
                  >
                    <path
                      fill-rule="evenodd"
                      d="M4.755 10.059a7.5 7.5 0 0 1 12.548-3.364l1.903 1.903h-3.183a.75.75 0 1 0 0 1.5h4.992a.75.75 0 0 0 .75-.75V4.356a.75.75 0 0 0-1.5 0v3.18l-1.9-1.9A9 9 0 0 0 3.306 9.67a.75.75 0 1 0 1.45.388Zm15.408 3.352a.75.75 0 0 0-.919.53 7.5 7.5 0 0 1-12.548 3.364l-1.902-1.903h3.183a.75.75 0 0 0 0-1.5H2.984a.75.75 0 0 0-.75.75v4.992a.75.75 0 0 0 1.5 0v-3.18l1.9 1.9a9 9 0 0 0 15.059-4.035.75.75 0 0 0-.53-.918Z"
                      clip-rule="evenodd"
                    />
                  </svg>

                  Change Infos
                </button>
              </form>
            </div>
            <div
              class="current__user__info section__style w-full lg:w-[40%] grow p-4 hidden sm:inline"
            >
              <div
                class="current__user__header flex items-center justify-between"
              >
                <div
                  class="current__user__header__left flex items-center gap-x-1.5"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    class="size-6 text-neongreen "
                  >
                    <path d="M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z" />
                    <path
                      fill-rule="evenodd"
                      d="M1.323 11.447C2.811 6.976 7.028 3.75 12.001 3.75c4.97 0 9.185 3.223 10.675 7.69.12.362.12.752 0 1.113-1.487 4.471-5.705 7.697-10.677 7.697-4.97 0-9.186-3.223-10.675-7.69a1.762 1.762 0 0 1 0-1.113ZM17.25 12a5.25 5.25 0 1 1-10.5 0 5.25 5.25 0 0 1 10.5 0Z"
                      clip-rule="evenodd"
                    />
                  </svg>

                  <span class="text-neongreen inter-bold inline sm:hidden md:inline">Profile Preview</span>
                </div>
                <div class="current__user__header__rigth">
                  <div
                    class="flex items-center gap-1.5 section__style px-2.5 py-1"
                  >
                    <div class="live size-2 rounded-full bg-neongreen"></div>
                    <span class="text-white inter-medium text-sm sm:text-base">Live Preview</span>
                  </div>
                </div>
              </div>

              <div class="current__user__info__data flex items-center flex-col h-full md:h-auto justify-center text-center">
                <div class="user__cover relative  md:mt-10">
                  <!-- Back Orbit -->
                  <div class="size-30 sm:size-35 md:size-51 border-2 border-neongreen rounded-full absolute inset-0 -skew-y-[36deg] -skew-x-[26deg] m-auto shadow-[0_0_6px_rgba(57,255,20,0.4),0_0_15px_rgba(57,255,20,0.5),0_0_30px_rgba(57,255,20,0.3)] -z-[222]"></div>

                  <!-- Avatar -->
                  <img
                    src=""
                    alt=""
                    class="user__avatar relative z-[333] size-30 sm:size-40 md:size-47 rounded-full mx-auto mt-5 border-4 border-neongreen shadow-[0_0_6px_rgba(131,234,80,0.7)]"
                  />

                  <!-- Front Orbit -->
                  <div class="size-30 sm:size-35 md:size-51 border-2 border-neongreen rounded-full absolute inset-0 skew-y-[36deg] skew-x-[26deg] m-auto shadow-[0_0_6px_rgba(57,255,20,0.4),0_0_15px_rgba(57,255,20,0.5),0_0_30px_rgba(57,255,20,0.3)]"></div>
                </div>
                <h2
                  class="user__name text-white inter-bold text-3xl tracking-wide mt-2 md:mt-10 mb-2"
                >
                  Stiven
                </h2>
                <p
                  class="user__email text-white/70 inter-medium text-xl tracking-wide"
                >
                  stiven@gmail.com
                </p>

                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 360 80"
                  class="mx-auto md:mt-3 w-48 xl:w-90 h-20"
                >
                  <defs>
                    <linearGradient id="wave" x1="0" y1="0" x2="1" y2="0">
                      <stop offset="0%" stop-color="#39FF14" />
                      <stop offset="50%" stop-color="#B4FF66" />
                      <stop offset="100%" stop-color="#39FF14" />
                    </linearGradient>
                  </defs>

                  <g
                    stroke="url(#wave)"
                    stroke-width="4"
                    stroke-linecap="round"
                  >
                    <path
                      d="
      M12 35 V58 M24 25 V58 M36 15 V58
      M48 5 V58 M60 19 V58 M72 29 V58
      M84 13 V58 M96 3 V58 M108 17 V58
      M120 27 V58 M132 35 V58 M144 21 V58
      M156 7 V58 M168 2 V58 M180 15 V58
      M192 25 V58 M204 31 V58 M216 17 V58
      M228 5 V58 M240 19 V58 M252 29 V58
      M264 13 V58 M276 3 V58 M288 17 V58
      M300 27 V58 M312 35 V58 M324 21 V58
      M336 11 V58 M348 25 V58
    "
                    />
                  </g>
                </svg>
              </div>
            </div>
          </div>
  `,
  );
  headerLeftWrapper.insertAdjacentHTML(
    "beforeend",
    `
     <p class="inter-bold tracking-wider text-growgreen text-base">
                  Edit Profile
                </p>
                <h2 class="inter-bold text-[22px] text-white lg:text-3xl pt-3">
                  Make <span class="title-gradient">SONORA</span> yours.
                </h2>
                <p class="text-white/50 pt-1">
                  Update your inforamtion and keep the vibe going.
                </p>
  `,
  );
  editInfoInputHandler();
};

window.addPlaylistDetailsToMianPage = async (playlistId) => {
  const loader = document.querySelector(".loader-wrapper");
  loader.classList.remove("hidden!");
  try{
    const request = await fetch(
      `https://sonora-backend-ueoc.onrender.com/api/playlists/${playlistId}`,
      {
        headers: {
          Authorization: `Bearer ${getTokenFromLocalStorage("userToken")}`,
        },
      },
    );
    const result = await request.json();
    const totalSongs = result.playlist.songs.length;
    const mainContent = document.querySelector(".main__content");
    insertPlaylistDetails(result.playlist);
    if (result.playlist.songs.length) {
      addPlayListDetailsTableItems(
        result.playlist.songs,
        document.querySelector(".table__body"),
      );
    }
    const tableRow = document.querySelectorAll(".table__row");
    playMusicStateInPlaylistHandler(
      tableRow,
      result.playlist.songs,
      "playedMusicInUserPlaylist",
      "playedMusicInLikedPlaylist",
    );
  } finally{
    loader.classList.add("hidden!")
    
  }
  


};

const editInfoInputHandler = async () => {
  const userName = document.querySelector("#user-name");
  const userEmail = document.querySelector("#user-email");
  const userSelectedAvatar = document.querySelector(".user__selected__avatar");
  const formBtn = document.querySelector(".form-btn");
  const userNameLive = document.querySelector(".user__name");
  const userEmailLive = document.querySelector(".user__email");
  const userAvatar = document.querySelector(".user__avatar");

  getCurrentUserInfos().then((res) => {
    userName.value = res.user.username;
    userEmail.value = res.user.email;
    userNameLive.innerHTML = res.user.username;
    userEmailLive.innerHTML = res.user.email;

    userAvatar.setAttribute(
      "src",
      res.user.avatar.startsWith("http")
        ? res.user.avatar
        : `https://sonora-backend-ueoc.onrender.com${res.user.avatar}`,
    );
  });

  userName.addEventListener(
    "keyup",
    (event) => (userNameLive.innerHTML = event.target.value),
  );
  userEmail.addEventListener(
    "keyup",
    (event) => (userEmailLive.innerHTML = event.target.value),
  );
  userSelectedAvatar.addEventListener("change", (event) => {
    avatar = event.target.files[0];

    userAvatar.setAttribute("src", URL.createObjectURL(avatar));
  });

  formBtn.addEventListener("click", async (event) => {
    event.preventDefault();
    const formData = new FormData();
    formData.append("username", userName.value);
    formData.append("email", userEmail.value);
    userNameLive.innerHTML = userName.value;
    userEmailLive.innerHTML = userEmail.value;

    if (avatar) {
      formData.append("avatar", avatar);
    }

    const loader = document.querySelector(".loader-wrapper");
    loader.classList.remove("hidden!");

    try {
      const response = await fetch(
        "https://sonora-backend-ueoc.onrender.com/api/profile",
        {
          method: "PATCH",
          headers: {
            Authorization: `Bearer ${getTokenFromLocalStorage("userToken")}`,
          },
          body: formData,
        },
      );
      const result = await response.json();
      if (result.success) {
        swal({
          timer: 2500,
          title: "Changes Saved!",
          text: "Your profile has been updated successfully.",
          icon: "success",
          className: "sonora-success",
        }).then((res) => {
          insertProfilePageToHome();
        });
      } else {
        swal({
          timer: 2500,
          title: "Couldn't update your profile. Please try again.",
          icon: "error",
          className: "sonora-error",
        });
      }
    } finally {
      loader.classList.add("hidden!");
    }
  });
};

window.playMusicHandler = async (musicId) => {
  if (isLogin()) {
    const audio = document.querySelector("audio");
    audio.pause();
    const musicName = document.querySelector(".music-name");
    const artistName = document.querySelector(".artist-name");
    const musicCover = document.querySelector(".music-cover");

    const loader = document.querySelector(".loader-wrapper");
    loader.classList.remove("hidden!");
    try {
      const request = await fetch(
        `https://sonora-backend-ueoc.onrender.com/api/songs/${musicId}`,
        {
          headers: {
            Authorization: `Bearer ${getTokenFromLocalStorage("userToken")}`,
          },
        },
      );
      const result = await request.json();

      musicName.innerHTML = result.song.title;
      artistName.innerHTML = result.song.artist;
      musicCover.setAttribute("src", result.song.cover);
      audio.setAttribute("src", result.song.audioUrl);

      audio.play();
    } finally {
      loader.classList.add("hidden!");
    }

    audio.addEventListener("playing", () => {
      localStorage.removeItem("playedMusicInPlaylist");

      const footerCurrentTime = document.querySelector(
        ".footer__current__time",
      );
      const footerTotalTime = document.querySelector(".footer__totaltime");
      const playBox = document.querySelector(".play__box");
      playBox.classList.remove("hidden");

      let totalSeconds = Math.floor(audio.duration);
      let minutes = Math.floor(totalSeconds / 60);
      let seconds = totalSeconds % 60;
      let totalTime = `${minutes}:${String(seconds).padStart(2, "0")}`;
      let aaa = null;

      footerTotalTime.innerHTML = totalTime;
      document.querySelector(".loader-wrapper").classList.add("hidden!");
      let audioTimer = setInterval(() => {
        aaa = (audio.currentTime / audio.duration) * 100;
        document.querySelector(".progress__bar__child").style.width = `${aaa}%`;
        let totalSeconds = Math.floor(audio.currentTime);
        let minutes = Math.floor(totalSeconds / 60);
        let seconds = totalSeconds % 60;
        let totalTime = `${minutes}:${String(seconds).padStart(2, "0")}`;
        footerCurrentTime.innerHTML = totalTime;
      }, 1000);
    });

    const forwardElem = document.querySelector(".forward");
    const rewindElem = document.querySelector(".rewind");

    forwardElem.addEventListener("click", () => {
      audio.currentTime += 10;
    });
    rewindElem.addEventListener("click", () => {
      audio.currentTime -= 10;
    });

    const footerVolume = document.querySelector(".footer__volume");
    audio.volume = 40 / 100;

    footerVolume.addEventListener("input", (event) => {
      audio.volume = event.target.value / 100;
    });

    audio.addEventListener("waiting", () => {
      document.querySelector(".loader-wrapper").classList.remove("hidden!");
    });

    const volumeUpIcon = document.querySelector(".volume__up");
    const volumeMuteIcon = document.querySelector(".volume__mute");

    volumeUpIcon.addEventListener("click", (event) => {
      volumeUpIcon.classList.add("hidden");
      audio.volume = 0;
      volumeMuteIcon.classList.remove("hidden");
    });

    volumeMuteIcon.addEventListener("click", (event) => {
      volumeMuteIcon.classList.add("hidden");
      audio.volume = 40 / 100;
      volumeUpIcon.classList.remove("hidden");
    });

    const playElem = document.querySelector(".play");
    const pauseElem = document.querySelector(".pause");

    playElem.addEventListener("click", () => {
      audio.play();
      playElem.classList.add("hidden");
      pauseElem.classList.remove("hidden");
    });

    pauseElem.addEventListener("click", () => {
      audio.pause();
      pauseElem.classList.add("hidden");
      playElem.classList.remove("hidden");
    });
  } else {
    location.replace("login.html");
  }
};

const insertPlaylistDetails = (playlist) => {
  
  const mainContent = document.querySelector(".main__content");
  mainContent.innerHTML = "";
  mainContent.insertAdjacentHTML(
    "beforeend",
    `
     <section class="playlist__info">
              <div
                class="playlist__info__wrapper mt-5 text-center xs:text-left flex gap-4 flex-col xs:flex-row"
              >
                <img
                src="${playlist.cover.includes("uploads")?`https://sonora-backend-ueoc.onrender.com${playlist.cover}`:`${playlist.cover}`}"

                  
                  alt="cover"
                  class="playlist__info__cover size-40 sm:size-50 lg:size-64 border border-white/5 shadow-[0_0_8px_rgba(131,234,80,0.25)] rounded-2xl mx-auto xs:mx-0"
                />
                <div class="playlist__info__wrapper__text space-y-3">
                  <span
                    class="section__style px-2 py-1.5 text-neongreen drop-shadow-[0_0_8px_rgba(131,234,80,0.25)]"
                    >PLAYLIST</span
                  >
                  <h2
                    class="playlist__name title-gradient text-3xl sm:text-4xl inter-bold pt-4"
                  >
                    ${playlist.title}
                  </h2>
                  <p
                    class="playlist__caption text-xl lg:text-2xl text-white/70"
                  >
                    ${playlist.description}
                  </p>
                  <div
                    class="playlist__total__song__infos flex items-center justify-center gap-1 text-base xs:text-xl lg:text-2xl section__style py-2 px-2.5 text-white/70"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      class="size-4 xs:size-6 lg:size-8 text-neongreen drop-shadow-[0_0_8px_rgba(131,234,80,0.25)]"
                    >
                      <path
                        fill-rule="evenodd"
                        d="M19.952 1.651a.75.75 0 0 1 .298.599V16.303a3 3 0 0 1-2.176 2.884l-1.32.377a2.553 2.553 0 1 1-1.403-4.909l2.311-.66a1.5 1.5 0 0 0 1.088-1.442V6.994l-9 2.572v9.737a3 3 0 0 1-2.176 2.884l-1.32.377a2.553 2.553 0 1 1-1.402-4.909l2.31-.66a1.5 1.5 0 0 0 1.088-1.442V5.25a.75.75 0 0 1 .544-.721l10.5-3a.75.75 0 0 1 .658.122Z"
                        clip-rule="evenodd"
                      />
                    </svg>
                    <p class="playlist__total__song__count__wrapper">
                      <span class="playlist__total__song__count">${playlist.songs.length}</span> songs
                    </p>
                    <div class="playlist__total__time__wrapper relative pl-5">
                      <p class="">
                      
                        <p class="playlist__total__hour__wrapper inline-block"><span class="playlist__total__hour"></span> hr</p> 
                        <span class="playlist__total__minute">18 </span> min
                      </p>
                    </div>
                  </div>
                  
                </div>
              </div>
            </section>
            <div class="playlist__songs section__style mt-6 rounded-[10px]!">
              <div class="playlist__song__wrapper w-full max-h-[307px] overflow-y-auto">
               ${
                 playlist.songs.length
                   ? `
                 <table
                  class="w-full   divide-y divide-white/5 border-0!"
                >
                  <thead>
                    <tr class="*:text-center *:py-2 *:text-white/70 *:px-2">
                      <th class="inter-bold text-white hidden sm:table-cell">
                        #
                      </th>
                      <th
                        class="inter-bold text-white text-left! sm:text-center!"
                      >
                        Name
                      </th>
                      <th class="inter-bold text-white hidden sm:table-cell">
                        Album
                      </th>
                      <th class="inter-bold text-white hidden lg:table-cell">
                        Data Added
                      </th>
                      <th
                        class="flex items-center justify-center divide-y divide-white/5"
                      >
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke-width="1.5"
                          stroke="currentColor"
                          class="size-6 hidden sm:inline-block"
                        >
                          <path
                            stroke-linecap="round"
                            stroke-linejoin="round"
                            d="M12 6v6h4.5m4.5 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"
                          />
                        </svg>
                        Duration
                      </th>
                    </tr>
                  </thead>
                  <tbody class="table__body  w-full divide-y divide-white/5"></tbody>
                </table>
                `
                   : `<h2 class="section__style text-center text-2xl text-white inter-bold tracking-wide py-3">There are no song in this playlist!</h2>`
               }
              </div>
            </div>
    
  `,
  );

  playlistDetailsTimeManager(
    playlist.songs,
    document.querySelector(".playlist__total__minute"),
    document.querySelector(".playlist__total__hour"),
  );
};

const playlistDetailsTimeManager = (playlist, minuteWrapper, hourWrapper) => {
  let totalMinute = 0,
    totalHour = 0,
    totalDuration = 0;
  playlist.forEach((item) => {
    totalDuration += item.duration;
  });
  totalHour = Math.floor(totalDuration / 3600);
  totalMinute = Math.floor((totalDuration % 3600) / 60);

  minuteWrapper.innerHTML = totalMinute;
  if(hourWrapper){
    hourWrapper.innerHTML = totalHour;

  }

  
  if (totalHour === 0) {
    document.querySelector(".playlist__total__hour__wrapper").innerHTML=""
    
    
  }
};


