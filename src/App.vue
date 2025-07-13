<template>
  <main>
    <div class="bg1">
      <div align="center" class="bg2">
        <section class="page">
          <v-row cols="12">
            <v-col cols="7">
              <div class="logo"  align="left">
                <img src="@/assets/logo.svg"/>
              </div>
            </v-col>
            <v-col cols="5" align="right">

                <v-btn-toggle
                  v-model="locale"
                  class="language-toggle"
                >
                  <v-btn value="ru" @click="setLanguage('ru')">RU</v-btn>
                  <v-btn value="en" @click="setLanguage('en')">En</v-btn>
                </v-btn-toggle>

            </v-col>
          </v-row>
      
          <div class="header"  align="left">
            <div class="header-title">
              <h1 class="top-header">{{t('top-header-1')}}</h1>
              <h1>{{t('top-header-2')}} &nbsp;<img src="@/assets/header-box.svg" /> {{t('top-header-3')}} </h1>
              <h1>{{t('top-header-4')}} <img src="@/assets/header-hands.svg" />  {{t('top-header-5')}}</h1>
            </div>
          </div>
          <div class="header-text"   align="left">
            <div >
              {{t('header-text')}}
            </div>
          </div>
          <MainProgress/>
          </section>
          <ScenariosBlock/>
          <div class="footer" align="center">
            <img src="@/assets/logo.svg"/>
            <div>
              {{t('footer-text')}}
            </div>
          </div>
      </div>
    </div>
  </main>
</template>

<script>
import MainProgress from '@/components/MainProgress'
import ScenariosBlock from '@/components/ScenariosBlock'
import { useI18n } from 'vue-i18n';


export default {
  setup() {
    const { t, locale } = useI18n();
    return { t, locale };
  },
  created () {
    const { t } = useI18n();
    document.title = t('title');
  },
  methods: {
    setLanguage (newLang) {
      this.locale = newLang;
      localStorage.setItem('lang', newLang);
    }
  },
  watch: {
    locale: {
      handler(newLang) {
        localStorage.setItem('lang', newLang);
      },
      immediate: true,
    },
  },
  components: {
    MainProgress,
    ScenariosBlock
  }
}
</script>

<style>
@font-face {
    font-family: 'Aeroport';
    src: local('Aeroport'), local('Aeroport'),
    url('@/assets/fonts/Aeroport-regular.otf') format('otf'),
    url('@/assets/fonts/Aeroport-regular.ttf') format('truetype');
    font-weight: 300;
    font-style: normal;
  }

@font-face {
  font-family: 'Aeroport-medium';
  src: local('Aeroport-medium'), local('Aeroport-medium'),
  url('@/assets/fonts/Aeroport-medium.otf') format('otf'),
  url('@/assets/fonts/Aeroport-medium.ttf') format('truetype');
  font-weight: 300;
  font-style: normal;
}

@font-face {
  font-family: 'Manrope-Medium';
  src: local('Manrope-Medium'), local('Manrope-Medium'),
  url('@/assets/fonts/Manrope_Cut_008-Medium.ttf') format('truetype'),
  url('@/assets/fonts/Manrope_Cut_008-Medium.eot') format('eot');
  font-weight: 300;
  font-style: normal;
}

@font-face {
  font-family: 'Manrope-Bold';
  src: local('Manrope-Bold'), local('Manrope-Bold'),
  url('@/assets/fonts/Manrope_Cut_008-ExtraBold.ttf') format('truetype'),
  url('@/assets/fonts/Manrope_Cut_008-ExtraBold.eot') format('eot');
  font-weight: 300;
  font-style: normal;
}

 body {
   background: black;
 }
 .bg1{
   background-image: url('@/assets/bg1.svg') ;
   background-position: 0% 25%;
   background-repeat:none;
 }
 .bg2{
    background-image: url('@/assets/bg2.svg');
    background-position: 100% 75%;
    background-repeat:none;
 }
 .page {
   max-width: 1440px;
 }
 .logo {
   width: 100%;
 }
 .logo img{
    max-width: 280px;
  }
 .header {
   width: 100%;
 }

 .language-toggle {
  
    width: 105px;
    height: 42px !important;
    border-radius: 12px !important;
    background-color: #262624;
    padding: 4px
  }
  .language-toggle .v-btn  {

    width: 48px !important;
    height: 34px !important;
    min-width: 34px !important;
    border-radius: 8px !important;
    color: #FFFFFF;
  }

  .language-toggle .v-btn:active {
    background-color: #454442;
  }

 @media screen and (width >= 700px) {
  .language-toggle {
    margin-top:60px;
    margin-right:42px;
  }
  .header-title h1 {
    font-family: Aeroport;
    font-weight: 600;
    font-size: 110px;
    leading-trim: Cap height;
    line-height: 90%;
    letter-spacing: -4%;
  }



  .top-header {
    font-size: 110px;
  }

 .header-text {
   font-size: 32px;
   padding: 35px 35px 70px 35px;
 }


 .header-text > div{
   width: 65%;
 }

 .logo {
   padding: 70px 35px 35px 35px;
 }

  .header {
    padding: 35px;
  }
  .footer {
    padding-top:100px;
  }

}

@media screen and (width  < 700px) {

  
  body {
    overflow: hidden !important;
  }

  ::-webkit-scrollbar {
    width: 10px;
    height: 10px;
  }

  ::-webkit-scrollbar-thumb {
    background: rgba(90, 90, 90);
  }

  ::-webkit-scrollbar-track {
    background: rgba(0, 0, 0, 0.2);
  }

  .language-toggle {
    margin-top:23px;
    margin-right:16px;
  }

  .header-title h1 {
    font-family: Aeroport;
    font-weight: 600;
    font-size: 57px;
    leading-trim: Cap height;
    line-height: 90%;
    letter-spacing: -4%;
  }

  .header-title img {
   height: 42px;
  }

  .top-header {
    font-size: 57px;
  }

  .header-text {
    font-size: 18px;
    padding: 16px 16px 35px 16px;
  }


 .logo {
   padding: 34px 16px 16px 16px;
 }
 .logo img{
    height: 22px;
  }
 .header {
   padding:16px;
 }


}

.top-header {
    font-family: Aeroport;
    font-weight: 600;
    leading-trim: Cap height;
    line-height: 90%;
    background: linear-gradient(90deg, #468648 0%, #7ACD7C 55.6%);
    -webkit-background-clip: text;
    background-clip: text;
    -webkit-text-fill-color: transparent;
  }

.header-title h1 img{
  vertical-align:middle;
}


 .header-text {
   font-family: 'Manrope-Medium';
   leading-trim: Cap height;
   line-height: 126%;
   letter-spacing: 0%;
   color: #FFFFFF;

 }

 .footer {
   padding-top:200px;
 }

 .footer div{
   font-family: 'Manrope-Medium';
   font-weight: 500;
   font-size: 18px;
   leading-trim: Cap height;
   line-height: 126%;
   letter-spacing: 0%;
   text-align: center;
   color: #FFFFFF;
   margin: 34px;
   text-align: center;
   opacity: 0.4;
 }

.cursor-pointer{
  cursor: pointer;
}
</style>
