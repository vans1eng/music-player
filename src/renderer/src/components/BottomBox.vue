<template>
  <div class="bottom-box-area" @click.stop @mouseover="bottomAreaShow" @mouseleave="bottomAreaHide">
    <div
      class="bottom-box"
      :style="{
        transform: `translateY(${globalStoreInstance.playDetailPageShow && !globalStoreInstance.bottomAreaShow ? 100 : 0}px)`
      }"
    >
      <span class="bottom-left-box">
        <div class="song-cover-img-box" @click="showPlayDetailPage">
          <img
            class="song-cover-img"
            :src="playerStoreInstance.nowPlaySong.coverUrl"
            :class="{ 'no-song': !playerStoreInstance.nowPlaySong.folderName }"
          />
          <div class="playDetailShow-btn">
            <svg
              t="1774066613782"
              class="icon"
              viewBox="0 0 1024 1024"
              version="1.1"
              xmlns="http://www.w3.org/2000/svg"
              p-id="3474"
              width="24"
              height="24"
            >
              <path
                d="M895.4 153.7c0-0.9-0.6-1.8-0.8-2.7s-0.6-2.2-1-3.2a30.7 30.7 0 0 0-1.7-3.1 18.3 18.3 0 0 0-1.3-2.4 30 30 0 0 0-8.9-8.9c-0.7-0.5-1.6-0.9-2.3-1.3l-3.2-2.1a30 30 0 0 0-3.2 0l-3-1.4a33.6 33.6 0 0 0-6.3-0.6H672a32 32 0 0 0 0 64h114.7L553.4 425.4a31.9 31.9 0 0 0 0 45.2 31.9 31.9 0 0 0 45.2 0L832 237.3V352a32 32 0 1 0 64 0V160a33.6 33.6 0 0 0-0.6-6.3zM425.4 553.4L192 786.7V672a32 32 0 1 0-64 0v192a33.6 33.6 0 0 0 0.6 6.3c0 0.9 0.6 1.8 0.8 2.7s0.6 2.2 1 3.2a30.7 30.7 0 0 0 1.7 3.1 18.3 18.3 0 0 0 1.3 2.4 29.1 29.1 0 0 0 8.9 8.9 18.3 18.3 0 0 0 2.4 1.3 30.7 30.7 0 0 0 3.1 1.7l3.2 1 2.7 0.8a33.6 33.6 0 0 0 6.3 0.6h192a32 32 0 0 0 0-64H237.3l233.3-233.4a32 32 0 0 0-45.2-45.2z"
                fill="#ffffff"
                p-id="3475"
              ></path>
            </svg>
          </div>
        </div>
        <div class="song-message-box">
          <span class="song-name">{{ playerStoreInstance.nowPlaySong.folderName ? playerStoreInstance.nowPlaySong.name : '未播放' }}</span>
          <span class="song-artist">{{ playerStoreInstance.nowPlaySong.folderName ? playerStoreInstance.nowPlaySong.artist : '' }}</span>
        </div>
      </span>
      <span class="bottom-mid-box">
        <span class="action-btns">
          <span class="last-btn" @click="playerStoreInstance.lastSong()">
            <svg
              t="1773989274834"
              class="icon"
              viewBox="0 0 1024 1024"
              version="1.1"
              xmlns="http://www.w3.org/2000/svg"
              p-id="2728"
              width="20"
              height="20"
            >
              <path
                d="M853.333333 123.938133a68.266667 68.266667 0 0 0-36.522666 10.581334L301.8752 460.253867c-14.336 9.079467-24.1664 22.596267-28.7744 37.649066V204.8a68.266667 68.266667 0 1 0-136.533333 0v614.4a68.266667 68.266667 0 1 0 136.533333 0l-0.068267-281.326933a68.334933 68.334933 0 0 0 32.085334 39.697066l514.9696 287.402667A68.266667 68.266667 0 0 0 921.6 805.307733V192.170667a68.266667 68.266667 0 0 0-68.266667-68.266667z"
                fill="#ffffff"
                p-id="2729"
                data-spm-anchor-id="a313x.search_index.0.i0.bac03a818i1W77"
                class="selected"
              ></path>
            </svg>
          </span>
          <span class="play-btn" @click="playerStoreInstance.togglePlay()">
            <svg
              t="1773989385079"
              class="icon"
              viewBox="0 0 1024 1024"
              version="1.1"
              xmlns="http://www.w3.org/2000/svg"
              p-id="3762"
              width="20"
              height="20"
              :style="{
                scale: playerStoreInstance.isPlaying ? 0 : 1,
                opacity: playerStoreInstance.isPlaying ? 0 : 1
              }"
            >
              <path
                d="M906.56 421.44L214.4 44.48A102.08 102.08 0 0 0 64 135.04v753.92a102.08 102.08 0 0 0 150.4 90.56l692.16-376.96a103.36 103.36 0 0 0 0-181.12z"
                fill="#ffffff"
                p-id="3763"
              ></path>
            </svg>
            <svg
              t="1773989622582"
              class="icon"
              viewBox="0 0 1024 1024"
              version="1.1"
              xmlns="http://www.w3.org/2000/svg"
              p-id="4795"
              width="24"
              height="24"
              :style="{
                scale: playerStoreInstance.isPlaying ? 1 : 0,
                opacity: playerStoreInstance.isPlaying ? 1 : 0
              }"
            >
              <path
                d="M288 128C235 128 192 171 192 224v576c0 53 43 96 96 96h64c53 0 96-43 96-96V224c0-53-43-96-96-96H288z m384 0c-53 0-96 43-96 96v576c0 53 43 96 96 96h64c53 0 96-43 96-96V224c0-53-43-96-96-96h-64z"
                p-id="4796"
                fill="#ffffff"
              ></path>
            </svg>
          </span>
          <span class="next-btn" @click="playerStoreInstance.nextSong()">
            <svg
              t="1773989274834"
              class="icon"
              viewBox="0 0 1024 1024"
              version="1.1"
              xmlns="http://www.w3.org/2000/svg"
              p-id="2728"
              width="20"
              height="20"
              style="scale: -1"
            >
              <path
                d="M853.333333 123.938133a68.266667 68.266667 0 0 0-36.522666 10.581334L301.8752 460.253867c-14.336 9.079467-24.1664 22.596267-28.7744 37.649066V204.8a68.266667 68.266667 0 1 0-136.533333 0v614.4a68.266667 68.266667 0 1 0 136.533333 0l-0.068267-281.326933a68.334933 68.334933 0 0 0 32.085334 39.697066l514.9696 287.402667A68.266667 68.266667 0 0 0 921.6 805.307733V192.170667a68.266667 68.266667 0 0 0-68.266667-68.266667z"
                fill="#ffffff"
                p-id="2729"
                data-spm-anchor-id="a313x.search_index.0.i0.bac03a818i1W77"
                class="selected"
              ></path>
            </svg>
          </span>
          <!-- 播放模式切换按钮 -->
          <span class="play-mode-btn" @click="playerStoreInstance.togglePlayMode()">
            <!-- 顺序播放图标 -->
            <svg
              v-if="playerStoreInstance.playMode === 'sequence'"
              xmlns="http://www.w3.org/2000/svg"
              xmlns:xlink="http://www.w3.org/1999/xlink"
              viewBox="0 0 24 24"
              width="24.000000"
              height="24.000000"
              fill="none"
              customFrame="#000000"
            >
              <g id="组合 11">
                <rect id="矩形 2" width="24.000000" height="24.000000" x="0.000000" y="0.000000" />
                <g id="组合 5">
                  <g id="组合 11">
                    <path
                      id="减去顶层"
                      d="M20.509 7.4933C20.9665 7.67806 21.4805 7.50012 21.7323 7.09481L20.1989 10.8708C19.9851 11.3972 19.4161 11.646 18.9057 11.4364L14.6415 9.68543C15.1458 9.85788 15.7036 9.60967 15.9089 9.11014C16.1163 8.60585 15.8882 8.03099 15.3989 7.80314L17.2527 8.56434Q17.0877 8.31587 16.905 8.0812L16.9045 8.0806Q16.3461 7.36346 15.622 6.7753Q14.7938 6.10259 13.8527 5.68299Q12.9528 5.28173 11.9497 5.11195L11.8425 5.0938C11.4579 5.02872 11.0704 5.00885 10.6799 5.0342Q9.73144 5.09577 8.90178 5.44202Q7.93069 5.84729 7.12238 6.64256Q6.38847 7.36462 5.96267 8.23705Q5.51882 9.14647 5.40976 10.2193L5.33799 10.9252L3.37231 10.7509L3.44408 10.045Q3.59195 8.59043 4.19374 7.35741Q4.77106 6.17454 5.76611 5.19555Q6.86206 4.11729 8.17869 3.56781Q9.30357 3.09835 10.5895 3.01487C11.1299 2.97979 11.6661 3.00728 12.1982 3.09734L12.3054 3.11549Q13.5514 3.32639 14.6693 3.82481Q15.8382 4.34601 16.867 5.18163Q17.7664 5.91218 18.4601 6.80296L18.4601 6.80304Q18.8935 7.35954 19.2465 7.97856L19.9056 6.3556C19.8045 6.82256 20.0509 7.30834 20.509 7.4933Z"
                      fill="currentColor"
                      fill-rule="evenodd"
                    />
                    <path
                      id="矩形 5"
                      d="M1.01594 0L1.08563 0C1.64672 0 2.10158 0.454853 2.10158 1.01594C2.10158 1.57703 1.64672 2.03188 1.08563 2.03188L1.01594 2.03188C0.454853 2.03188 0 1.57703 0 1.01594C0 0.454853 0.454853 0 1.01594 0Z"
                      fill="currentColor"
                      fill-rule="evenodd"
                      transform="matrix(0.924873,0.380277,-0.380277,0.924873,14.3519,7.371)"
                    />
                    <rect
                      id="矩形 3"
                      width="2.637413"
                      height="2.000000"
                      x="0.000000"
                      y="0.000000"
                      rx="1.000000"
                      fill="currentColor"
                      transform="matrix(-0.374406,0.927265,-0.927265,-0.374406,22.4242,5.42181)"
                    />
                  </g>
                  <g id="组合 12">
                    <path
                      id="减去顶层"
                      d="M17.1366 4.49318C17.5942 4.67794 18.1082 4.5 18.36 4.09469L16.8265 7.87068C16.6128 8.39704 16.0438 8.64592 15.5334 8.43632L11.2692 6.68531C11.7735 6.85776 12.3312 6.60955 12.5366 6.11002C12.744 5.60572 12.5159 5.03087 12.0266 4.80302L13.8804 5.56422Q13.7154 5.31575 13.5327 5.08108L13.5322 5.08048Q12.9738 4.36333 12.2497 3.77518Q11.4215 3.10247 10.4804 2.68287Q9.58048 2.28161 8.57736 2.11183L8.47014 2.09368C8.08561 2.02859 7.6981 2.00873 7.3076 2.03408Q6.35913 2.09565 5.52946 2.4419Q4.55838 2.84717 3.75006 3.64244Q3.01616 4.3645 2.59036 5.23693Q2.14651 6.14635 2.03744 7.21916L1.96568 7.92506L0 7.75077L0.071764 7.04487Q0.21964 5.59031 0.82143 4.35729Q1.39874 3.17441 2.39379 2.19543Q3.48974 1.11717 4.80637 0.567686Q5.93126 0.0982276 7.21723 0.0147488C7.75758 -0.0203281 8.29379 0.00716206 8.82588 0.0972211L8.93309 0.115368Q10.1791 0.326269 11.297 0.824686Q12.4659 1.34589 13.4947 2.18151Q14.3941 2.91206 15.0877 3.80283L15.0878 3.80292Q15.5211 4.35941 15.8742 4.97844L16.5333 3.35548C16.4322 3.82244 16.6786 4.30822 17.1366 4.49318Z"
                      fill="currentColor"
                      fill-rule="evenodd"
                      transform="matrix(-1,0,0,-1,20.0519,20.5106)"
                    />
                    <path
                      id="矩形 5"
                      d="M1.01594 0L1.08563 0C1.64672 0 2.10158 0.454853 2.10158 1.01594C2.10158 1.57703 1.64672 2.03188 1.08563 2.03188L1.01594 2.03188C0.454853 2.03188 0 1.57703 0 1.01594C0 0.454853 0.454853 0 1.01594 0Z"
                      fill="currentColor"
                      fill-rule="evenodd"
                      transform="matrix(-0.924873,-0.380277,0.380277,-0.924873,9.07233,16.1397)"
                    />
                    <rect
                      id="矩形 3"
                      width="2.637413"
                      height="2.000000"
                      x="0.000000"
                      y="0.000000"
                      rx="1.000000"
                      fill="currentColor"
                      transform="matrix(0.374406,-0.927265,0.927265,0.374406,1.00006,18.0889)"
                    />
                  </g>
                </g>
              </g>
            </svg>
            <!-- 单曲循环图标 -->
            <svg
              v-else-if="playerStoreInstance.playMode === 'loop'"
              xmlns="http://www.w3.org/2000/svg"
              xmlns:xlink="http://www.w3.org/1999/xlink"
              viewBox="0 0 24 24"
              width="24.000000"
              height="24.000000"
              fill="none"
              customFrame="#000000"
            >
              <g id="组合 6">
                <rect id="矩形 2" width="24.000000" height="24.000000" x="0.000000" y="0.000000" />
                <g id="组合 5">
                  <g id="组合 11">
                    <path
                      id="减去顶层"
                      d="M20.509 7.4933C20.9665 7.67806 21.4805 7.50012 21.7323 7.09481L20.1989 10.8708C19.9851 11.3972 19.4161 11.646 18.9057 11.4364L14.6415 9.68543C15.1458 9.85788 15.7036 9.60967 15.9089 9.11014C16.1163 8.60585 15.8882 8.03099 15.3989 7.80314L17.2527 8.56434Q17.0883 8.31676 16.9063 8.08288L16.9045 8.0806L16.9045 8.08058Q16.3461 7.36344 15.622 6.7753Q14.7938 6.10259 13.8527 5.68299Q12.9528 5.28173 11.9497 5.11195L11.8425 5.0938Q11.5905 5.05116 11.3369 5.0344Q11.0098 5.01278 10.6799 5.0342Q9.73144 5.09577 8.90177 5.44202Q7.93069 5.84729 7.12238 6.64256Q6.38847 7.36462 5.96267 8.23705Q5.51882 9.14648 5.40976 10.2193L5.33799 10.9252L3.37231 10.7509L3.44408 10.045Q3.59195 8.59044 4.19374 7.35741Q4.77106 6.17454 5.76611 5.19555Q6.86206 4.11729 8.17869 3.56781Q9.30357 3.09835 10.5895 3.01487Q11.0459 2.98524 11.4984 3.01513L11.4984 3.01513L11.4984 3.01513Q11.8495 3.03832 12.1982 3.09734L12.3054 3.11549Q13.5514 3.32639 14.6693 3.82481L14.6693 3.82482Q15.8382 4.34602 16.867 5.18163Q17.7664 5.91218 18.4601 6.80295L18.4601 6.80307Q18.8935 7.35955 19.2465 7.97856L19.9056 6.3556C19.8045 6.82256 20.0509 7.30834 20.509 7.4933Z"
                      fill="currentColor"
                      fill-rule="evenodd"
                    />
                    <path
                      id="矩形 5"
                      d="M1.01594 0L1.08563 0C1.64672 0 2.10158 0.454853 2.10158 1.01594C2.10158 1.57703 1.64672 2.03188 1.08563 2.03188L1.01594 2.03188C0.454853 2.03188 0 1.57703 0 1.01594C0 0.454853 0.454853 0 1.01594 0Z"
                      fill="currentColor"
                      fill-rule="evenodd"
                      transform="matrix(0.924873,0.380277,-0.380277,0.924873,14.3519,7.371)"
                    />
                    <rect
                      id="矩形 3"
                      width="2.637413"
                      height="2.000000"
                      x="0.000000"
                      y="0.000000"
                      rx="1.000000"
                      fill="currentColor"
                      transform="matrix(-0.374406,0.927265,-0.927265,-0.374406,22.4242,5.42181)"
                    />
                  </g>
                  <g id="组合 12">
                    <path
                      id="减去顶层"
                      d="M17.1366 4.49318C17.5942 4.67794 18.1082 4.5 18.36 4.09469L16.8265 7.87068C16.6128 8.39704 16.0438 8.64592 15.5334 8.43632L11.2692 6.68531C11.7735 6.85776 12.3312 6.60955 12.5366 6.11002C12.744 5.60572 12.5159 5.03087 12.0266 4.80302L13.8804 5.56422Q13.7154 5.31575 13.5327 5.08108L13.5322 5.08048Q12.9738 4.36333 12.2497 3.77518Q11.4215 3.10247 10.4804 2.68287Q9.58048 2.28161 8.57736 2.11183L8.47014 2.09368C8.08561 2.02859 7.6981 2.00873 7.3076 2.03408Q6.35913 2.09565 5.52946 2.4419Q4.55838 2.84717 3.75006 3.64244Q3.01616 4.3645 2.59036 5.23693Q2.14651 6.14635 2.03744 7.21916L1.96568 7.92506L0 7.75077L0.071764 7.04487Q0.21964 5.59031 0.82143 4.35729Q1.39874 3.17441 2.39379 2.19543Q3.48974 1.11717 4.80637 0.567686Q5.93126 0.0982276 7.21723 0.0147488C7.75758 -0.0203281 8.29379 0.00716206 8.82588 0.0972211L8.93309 0.115368Q10.1791 0.326269 11.297 0.824686Q12.4659 1.34589 13.4947 2.18151Q14.3941 2.91206 15.0877 3.80283L15.0878 3.80292Q15.5211 4.35941 15.8742 4.97844L16.5333 3.35548C16.4322 3.82244 16.6786 4.30822 17.1366 4.49318Z"
                      fill="currentColor"
                      fill-rule="evenodd"
                      transform="matrix(-1,0,0,-1,20.0519,20.5106)"
                    />
                    <path
                      id="矩形 5"
                      d="M1.01594 0L1.08563 0C1.64672 0 2.10158 0.454853 2.10158 1.01594C2.10158 1.57703 1.64672 2.03188 1.08563 2.03188L1.01594 2.03188C0.454853 2.03188 0 1.57703 0 1.01594C0 0.454853 0.454853 0 1.01594 0Z"
                      fill="currentColor"
                      fill-rule="evenodd"
                      transform="matrix(-0.924873,-0.380277,0.380277,-0.924873,9.07233,16.1397)"
                    />
                    <rect
                      id="矩形 3"
                      width="2.637413"
                      height="2.000000"
                      x="0.000000"
                      y="0.000000"
                      rx="1.000000"
                      fill="currentColor"
                      transform="matrix(0.374406,-0.927265,0.927265,0.374406,1.00006,18.0889)"
                    />
                  </g>
                  <path
                    id="矩形 7"
                    d="M10.9142 8.00012L11.5 8.00012C12.0523 8.00012 12.5 8.44784 12.5 9.00012L12.5 15.5001L13.2501 15.5001C13.6643 15.5001 14.0001 15.8359 14.0001 16.2501C14.0001 16.6643 13.6643 17.0001 13.2501 17.0001L12.5 17.0001L10.5 17.0001L9.75006 17.0001C9.33585 17.0001 9.00006 16.6643 9.00006 16.2501C9.00006 15.8359 9.33585 15.5001 9.75006 15.5001L10.5 15.5001L10.5 9.50012L9.72431 9.50012C9.45704 9.50012 9.32319 9.17698 9.51217 8.98799L10.2071 8.29303C10.3947 8.10548 10.649 8.00012 10.9142 8.00012Z"
                    fill="currentColor"
                    fill-rule="evenodd"
                  />
                </g>
              </g>
            </svg>
            <!-- 随机播放图标 -->
            <svg
              v-else
              xmlns="http://www.w3.org/2000/svg"
              xmlns:xlink="http://www.w3.org/1999/xlink"
              viewBox="0 0 24 24"
              width="24.000000"
              height="24.000000"
              fill="none"
              customFrame="#000000"
            >
              <g id="组合 10">
                <rect id="矩形 2" width="24.000000" height="24.000000" x="0.000000" y="0.000000" />
                <g id="组合 9">
                  <path
                    id="减去顶层"
                    d="M18.5676 5.15521L15.4123 2C15.4173 2.00477 15.4222 2.00959 15.4271 2.01448L21.084 7.67133C21.4799 8.06731 21.4799 8.68957 21.084 9.08555L18.4665 11.7031C18.8312 11.3105 18.8226 10.6964 18.4405 10.3143C18.0622 9.93602 17.4566 9.92376 17.0636 10.2775L17.9626 9.37844L15.5732 9.37844Q14.9758 9.37844 14.4658 9.58968Q13.9558 9.80091 13.5334 10.2234Q13.1109 10.6459 12.8997 11.1558Q12.6884 11.6658 12.6884 12.2632Q12.6884 13.2749 12.3308 14.1384Q11.9731 15.002 11.2577 15.7173Q10.5424 16.4327 9.67883 16.7904Q8.81531 17.1481 7.80363 17.1481L3 17.1481L3 15.1481L7.80363 15.1481Q8.40109 15.1481 8.91106 14.9368Q9.42103 14.7256 9.8435 14.3031Q10.266 13.8806 10.4772 13.3707Q10.6884 12.8607 10.6884 12.2632Q10.6884 11.2516 11.0461 10.3881Q11.4038 9.52453 12.1192 8.80917Q12.8345 8.0938 13.698 7.73612Q14.5616 7.37844 15.5732 7.37844L17.9626 7.37844L17.1752 6.59104C17.5672 6.96005 18.1843 6.95291 18.5676 6.56961C18.9581 6.17904 18.9581 5.54579 18.5676 5.15521Z"
                    fill="currentColor"
                    fill-rule="evenodd"
                  />
                  <path
                    id="矩形 9"
                    d="M1.00013 0L1.50794 0C2.0603 0 2.50807 0.447774 2.50807 1.00013C2.50807 1.55249 2.0603 2.00026 1.50794 2.00026L1.25404 2.00026L1.00013 2.00026C0.447774 2.00026 0 1.55249 0 1.00013C0 0.447774 0.447774 0 1.00013 0Z"
                    fill="currentColor"
                    fill-rule="evenodd"
                    transform="matrix(0.707107,0.707107,-0.707107,0.707107,17.5013,4.08862)"
                  />
                  <path
                    id="矩形 10"
                    d="M1.00404 0L1.39187 0C1.94639 0 2.39592 0.449524 2.39592 1.00404C2.39592 1.55856 1.94639 2.00808 1.39187 2.00808L1.19796 2.00808L1.00404 2.00808C0.449525 2.00808 0 1.55856 0 1.00404C0 0.449525 0.449525 0 1.00404 0Z"
                    fill="currentColor"
                    fill-rule="evenodd"
                    transform="matrix(0.707107,-0.707107,-0.707107,-0.707107,17.5188,12.6557)"
                  />
                  <path
                    id="减去顶层"
                    d="M9.98255 10.3163Q9.91615 10.241 9.8435 10.1684Q9.42103 9.74592 8.91106 9.53469Q8.40109 9.32346 7.80363 9.32346L3 9.32346L3 7.32346L7.80363 7.32346Q8.81529 7.32346 9.6788 7.68113L9.67883 7.68114Q10.3859 7.974 10.9936 8.50665Q10.4384 9.179 10.1193 9.94919Q10.0444 10.13 9.98255 10.3163ZM12.3833 15.9099Q12.991 16.4425 13.698 16.7354L13.6981 16.7354Q14.5616 17.0931 15.5732 17.0931L17.9626 17.0931L17.394 17.6617C17.7872 17.2824 18.4134 17.2868 18.8013 17.6746C19.1618 18.0352 19.1909 18.6017 18.8886 18.9956L21.084 16.8002C21.4799 16.4042 21.4799 15.7819 21.084 15.386L18.8086 13.1106C19.1027 13.5058 19.0704 14.0672 18.7117 14.4258C18.3476 14.7899 17.7745 14.8176 17.3785 14.5089L17.9626 15.0931L15.5732 15.0931Q14.9758 15.0931 14.4659 14.8819L14.4658 14.8818L14.4657 14.8818Q13.9558 14.6706 13.5334 14.2481Q13.4607 14.1755 13.3943 14.1002Q13.3324 14.2865 13.2575 14.4673Q12.9385 15.2375 12.3833 15.9099Z"
                    fill="currentColor"
                    fill-rule="evenodd"
                  />
                  <path
                    id="矩形 11"
                    d="M1.00219 0L1.92845 0C2.48194 0 2.93064 0.448696 2.93064 1.00219C2.93064 1.55569 2.48194 2.00438 1.92845 2.00438L1.46532 2.00438L1.00219 2.00438C0.448696 2.00438 0 1.55569 0 1.00219C0 0.448696 0.448696 0 1.00219 0Z"
                    fill="currentColor"
                    fill-rule="evenodd"
                    transform="matrix(0.707107,-0.707107,-0.707107,-0.707107,17.5195,20.3764)"
                  />
                  <path
                    id="矩形 12"
                    d="M1.00205 0L1.74778 0C2.3012 0 2.74983 0.448632 2.74983 1.00205C2.74983 1.55546 2.3012 2.0041 1.74778 2.0041L1.37491 2.0041L1.00205 2.0041C0.448632 2.0041 0 1.55546 0 1.00205C0 0.448632 0.448632 0 1.00205 0Z"
                    fill="currentColor"
                    fill-rule="evenodd"
                    transform="matrix(0.707107,0.707107,-0.707107,0.707107,17.5192,11.8145)"
                  />
                </g>
              </g>
            </svg>
          </span>
        </span>
        <span class="scrollBar-box">
          <span class="song-time">{{ formatTime(playerStoreInstance.currentTime) }}</span>
          <div class="song-scrollBar-bg" ref="songProcessRef" @mousedown="startSongProcessDrag">
            <div class="song-scrollBar-filled" :style="{ width: songProcessPercent }"></div>
          </div>
          <span class="song-time">{{ formatTime(playerStoreInstance.audio.duration || 0) }}</span>
          <span
            class="desktop-lyric-icon"
            :class="{ active: globalStoreInstance.desktopLyricShow }"
            @click="globalStoreInstance.toggleDesktopLyric()"
            title="桌面歌词"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              xmlns:xlink="http://www.w3.org/1999/xlink"
              viewBox="0 0 24 24"
              width="24.000000"
              height="24.000000"
              fill="none"
              customFrame="#000000"
            >
              <g id="组合 1">
                <rect id="矩形 1" width="24.000000" height="24.000000" x="0.000000" y="0.000000" />
                <path
                  id=""
                  d="M8.74365 12.6167Q8.74365 10.7622 10.5981 10.7622L14.105 10.7622Q15.9595 10.7622 15.9595 12.6167L15.9595 15.5522Q15.9595 17.4067 14.105 17.4067L10.5981 17.4067Q8.74365 17.4067 8.74365 15.5522L8.74365 12.6167ZM13.8721 12.7793L10.8311 12.7793L10.8311 15.3896L13.8721 15.3896L13.8721 12.7793ZM4.98193 8.76709Q6.94189 8.76709 6.94189 10.7271L6.94189 17.5298L7.44727 17.5298Q8.52393 17.5298 8.52393 18.6108L8.52393 18.6855Q8.52393 19.7622 7.44727 19.7622L6.76172 19.7622Q4.80176 19.7622 4.80176 17.8022L4.80176 10.9995L4.604 10.9995Q3.52295 10.9995 3.52295 9.91846L3.52295 9.84814Q3.52295 8.76709 4.604 8.76709L4.98193 8.76709ZM5.35986 3.58154Q6.31348 3.11572 6.76172 4.05176L7.71533 5.95898Q8.18555 6.9126 7.24951 7.36084L7.1748 7.396Q6.22119 7.86621 5.77295 6.93018L4.81934 5.02295Q4.34912 4.06934 5.28516 3.6167L5.35986 3.58154ZM17.9766 3.90674Q18.895 3.90674 19.3784 4.38574Q19.8662 4.86035 19.8662 5.79639L19.8662 17.9297Q19.8662 18.8481 19.3872 19.3315Q18.9126 19.8193 17.9766 19.8193L16.8428 19.8193Q15.832 19.8193 15.832 18.8086L15.832 18.7559Q15.832 17.7495 16.8428 17.7495L17.7437 17.7495L17.7437 5.97656L9.94775 5.97656Q8.94141 5.97656 8.94141 4.96582L8.94141 4.91309Q8.94141 3.90674 9.94775 3.90674L17.9766 3.90674ZM15.3838 7.45312Q16.355 7.45312 16.355 8.42432L16.355 8.49463Q16.355 9.46582 15.3838 9.46582L9.30176 9.46582Q8.32617 9.46582 8.32617 8.49463L8.32617 8.42432Q8.32617 7.45312 9.30176 7.45312L15.3838 7.45312Z"
                  fill="currentColor"
                  fill-rule="nonzero"
                />
              </g>
            </svg>
          </span>
        </span>
      </span>
      <span class="bottom-right-box">
        <span class="volume-icon">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
            class="lucide lucide-volume2-icon lucide-volume-2"
          >
            <path
              d="M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z"
            />
            <path d="M16 9a5 5 0 0 1 0 6" />
            <path d="M19.364 18.364a9 9 0 0 0 0-12.728" />
          </svg>
        </span>
        <div class="volume-scrollBar-bg" ref="volumeRef" @mousedown="startVolumeDrag">
          <div class="volume-scrollBar-filled" :style="{ width: volumePercent }"></div>
        </div>
        <span class="playList-icon" @click="togglePlayListBoxShow">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
            class="lucide lucide-list-music-icon lucide-list-music"
          >
            <path d="M16 5H3" />
            <path d="M11 12H3" />
            <path d="M11 19H3" />
            <path d="M21 16V5" />
            <circle cx="18" cy="16" r="3" />
          </svg>
        </span>
      </span>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { usePlayerStore } from '../stores/player'
import { useGlobalStore } from '../stores/global'

const playerStoreInstance = usePlayerStore()
const globalStoreInstance = useGlobalStore()

const isVolumeDragging = ref(false)
const volumeRef = ref(null)

const isSongProcessDragging = ref(false)
const songProcessRef = ref(null)
const tempSongProcess = ref(0) // 拖动时的临时进度值

function bottomAreaShow() {
  if (globalStoreInstance.playDetailPageShow) {
    globalStoreInstance.bottomAreaShow = true
  }
}

function bottomAreaHide() {
  if (globalStoreInstance.playDetailPageShow) {
    globalStoreInstance.bottomAreaShow = false
  }
}

// 音量百分比
const volumePercent = computed(() => {
  return `${playerStoreInstance.volume * 100}%`
})

// 歌曲进度百分比
const songProcessPercent = computed(() => {
  // 如果正在拖动，使用临时值；否则使用实际播放进度
  if (isSongProcessDragging.value) {
    return `${tempSongProcess.value * 100}%`
  }

  const percent = playerStoreInstance.currentTime / playerStoreInstance.audio.duration
  return `${Math.max(0, Math.min(1, percent)) * 100}%`
})

function showPlayDetailPage() {
  globalStoreInstance.playDetailPageShow = true
}

// 格式化时间
function formatTime(seconds) {
  if (isNaN(seconds)) return '00:00'
  const mins = Math.floor(seconds / 60)
  const secs = Math.floor(seconds % 60)
  return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`
}

// 更新音量
function updateVolume(clientX) {
  if (!volumeRef.value) return

  const rect = volumeRef.value.getBoundingClientRect()
  const x = clientX - rect.left
  let percent = x / rect.width

  // 限制在 0-1 之间
  percent = Math.max(0, Math.min(1, percent))

  playerStoreInstance.volume = percent

  // 更新 audio 音量
  if (playerStoreInstance.audio) {
    playerStoreInstance.audio.volume = percent
  }
}

// 更新歌曲进度（只更新临时值）
function updateSongProcess(clientX) {
  if (!songProcessRef.value) return

  const rect = songProcessRef.value.getBoundingClientRect()
  const x = clientX - rect.left
  let percent = x / rect.width

  // 限制在 0-1 之间
  percent = Math.max(0, Math.min(1, percent))

  // 只更新临时值，不更新 audio.currentTime
  tempSongProcess.value = percent
}

// 开始拖动歌曲进度条
function startSongProcessDrag(e) {
  isSongProcessDragging.value = true
  updateSongProcess(e.clientX)
}

// 开始拖动音量条
function startVolumeDrag(e) {
  isVolumeDragging.value = true
  updateVolume(e.clientX)
}

// 拖动中
function onDrag(e) {
  if (isVolumeDragging.value) {
    updateVolume(e.clientX)
  }
  if (isSongProcessDragging.value) {
    updateSongProcess(e.clientX)
  }
}

// 结束拖动
function endDrag() {
  if (isSongProcessDragging.value) {
    // 拖动结束时，才真正更新音频播放时间
    if (playerStoreInstance.audio.duration) {
      playerStoreInstance.audio.currentTime =
        tempSongProcess.value * playerStoreInstance.audio.duration
    }
  }

  isVolumeDragging.value = false
  isSongProcessDragging.value = false
}

// 更新播放时间
function updateTime() {
  playerStoreInstance.currentTime = playerStoreInstance.audio.currentTime
}

function togglePlayListBoxShow() {
  globalStoreInstance.playListBoxShow = !globalStoreInstance.playListBoxShow
}

// 全局事件监听
onMounted(() => {
  window.addEventListener('mousemove', onDrag)
  window.addEventListener('mouseup', endDrag)

  // 监听音频播放进度
  if (playerStoreInstance.audio) {
    playerStoreInstance.audio.addEventListener('timeupdate', updateTime)
    // 初始化音量
    playerStoreInstance.audio.volume = playerStoreInstance.volume || 0.5
  }
})

onUnmounted(() => {
  window.removeEventListener('mousemove', onDrag)
  window.removeEventListener('mouseup', endDrag)

  // 移除音频事件监听
  if (playerStoreInstance.audio) {
    playerStoreInstance.audio.removeEventListener('timeupdate', updateTime)
  }
})
</script>

<style scoped>
.bottom-box-area {
  width: 100%;
  height: 100px;
  display: flex;
  z-index: 100;
  align-items: end;
  position: absolute;
  bottom: 0;
}
.bottom-box {
  transition: 0.2s;
  width: 100%;
  height: 80px;
  display: flex;
  position: relative;
  padding-inline: 15px;
  background-color: rgb(20, 20, 20);
}

.left-tabbar {
  width: 200px;
  height: 100%;
  border-radius: 15px;
}

.right-tabbar {
  flex: 1;
  display: flex;
  flex-direction: column;
}

.playList-box {
  flex: 1;
  border-radius: 15px;
  margin-bottom: 10px;
}
.bottom-left-box {
  padding-top: 15px;
  padding-bottom: 15px;
  display: flex;
  flex: 1;
  min-width: 200px;
  margin-right: 20px;
}

.bottom-mid-box {
  flex: 3;
  display: flex;
}

.scrollBar-box {
  flex: 3;
  display: flex;
  align-items: center;
  padding: 0 15px;
}

.action-btns {
  display: flex;
  align-items: center;
  margin-right: 20px;
}

.play-btn svg {
  transition: 0.2s;
  position: absolute;
}

.play-btn {
  margin-inline: 10px;
}

.action-btns span {
  width: 30px;
  height: 30px;
  transition: 0.2s;
  display: flex;
  align-items: center;
  justify-content: center;
}

.action-btns span:hover {
  cursor: pointer;
}

.action-btns span:active {
  scale: 0.8;
}

.play-mode-btn {
  width: 30px;
  height: 30px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #fff;
  margin-left: 15px;
}

.play-mode-btn:hover {
  cursor: pointer;
  color: #4ade80;
}

.time-display {
  display: flex;
  justify-content: space-between;
  color: #fff;
  font-size: 0.75rem;
  margin-bottom: 5px;
}

.song-time {
  color: #fff;
  font-size: 0.8rem;
  min-width: 36px;
  text-align: center;
}

.song-scrollBar-bg {
  width: 100%;
  height: 3px;
  border-radius: 3px;
  background-color: #7b7b7b;
  display: flex;
  position: relative;
  align-items: center;
  cursor: pointer;
  margin-inline: 10px;
}

.song-scrollBar-filled {
  height: 100%;
  border-radius: 5px;
  background-color: #fff;
  position: absolute;
  left: 0;
  top: 0;
  pointer-events: none;
}

.song-scrollBar-holder {
  width: 12px;
  height: 12px;
  border-radius: 50%;
  background-color: #fff;
  position: absolute;
  transform: translateX(-50%);
  cursor: pointer;
  pointer-events: auto;
  transition: background-color 0.2s;
}

.song-scrollBar-holder:hover {
  background-color: #e8e8e8;
}

.song-scrollBar-holder:active {
  background-color: #a1a1a1;
}

.bottom-right-box {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: end;
  padding-left: 10px;
}
.volume-icon {
  display: flex;
  align-items: center;
  justify-content: center;
  color: #fff;
}

.volume-scrollBar-bg {
  margin-inline: 10px;
  width: 100%;
  height: 3px;
  border-radius: 3px;
  background-color: #7b7b7b;
  display: flex;
  position: relative;
  align-items: center;
  cursor: pointer;
  max-width: 150px;
}

.volume-scrollBar-filled {
  height: 100%;
  border-radius: 5px;
  background-color: #fff;
  position: absolute;
  left: 0;
  top: 0;
  pointer-events: none;
}

.volumn-scrollBar-holder {
  width: 15px;
  height: 15px;
  border-radius: 15px;
  background-color: #fff;
  position: absolute;
  transform: translateX(-50%);
  cursor: pointer;
  pointer-events: auto;
}

.volumn-scrollBar-holder:hover {
  background-color: #e8e8e8;
}

.volumn-scrollBar-holder:active {
  background-color: #a1a1a1;
}

.song-cover-img-box{
  min-width: 80px;
  width: 80px;
  height: 80px;
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-right: 20px;
  transform: translateY(-32px);
  z-index: 10;
  overflow: hidden;
  border-radius: 64px;
}

.song-cover-img {
  width: 80px;
  height: 80px;
  position: relative;
  display: flex;
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
}

.song-cover-img.no-song {
  background-color: #000;
}

.song-cover-img::after {
  content: '';
  position: absolute;
  width: 20px;
  height: 20px;
  background-color: rgb(20, 20, 20);
  border-radius: 20px;
  pointer-events: none;
}

.playDetailShow-btn {
  position: absolute;
  transition: 0.3s;
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
}

.song-cover-img:hover .playDetailShow-btn {
  cursor: pointer;
  background-color: rgba(0, 0, 0, 0.3);
}

.song-cover-img:hover svg {
  opacity: 0.5;
}

.playDetailShow-btn svg {
  transition: 0.3s;
  width: 70%;
  height: 70%;
  stroke: #fff;
  opacity: 0;
}

.song-message-box {
  color: #fff;
  font-weight: 600;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  justify-content: center;
}

.song-name {
  width: 100%; /* 继承父元素宽度 */
  font-size: 0.9rem;
  margin-bottom: 5px;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.song-artist {
  font-size: 0.7rem;
  opacity: 0.5;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.playList-icon {
  width: 30px;
  height: 30px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #fff;
  margin-inline: 15px;
  transition: 0.2s;
}

.playList-icon:hover {
  cursor: pointer;
}

.playList-icon:active {
  scale: 0.8;
}

.desktop-lyric-icon {
  width: 30px;
  height: 30px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #fff;
  margin-left: 20px;
  transition: 0.2s;
}

.desktop-lyric-icon:hover {
  cursor: pointer;
}
.desktop-lyric-icon.active {
  color: #4ade80;
}
</style>
