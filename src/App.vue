<template>
  <main>
    <div class="bg1">
      <div align="center" class="bg2">
        <section class="page">
          <div class="logo"  align="left">
            <img src="@/assets/logo.svg"/>
          </div>
          <div class="header"  align="left">
            <div class="header-title">
              <h1 class="top-header">20 ключевых сценариев</h1>
              <h1>опыта &nbsp;<img src="@/assets/header-box.svg" /> покупки </h1>
              <h1>и <img src="@/assets/header-hands.svg" />  продажи на Авито</h1>
            </div>
          </div>
          <div class="header-text"   align="left">
            <div >
              Мы стремимся сделать опыт продавцов и покупателей максимально удобным и приятным.
              Для этого мы запускаем портал с ключевыми пользовательскими сценариями.
            </div>
          </div>
          <MainProgress/>
          </section>
          <ScenariosBlock/>
          <div class="footer" align="center">
            <img src="@/assets/logo.svg"/>
            <div>
              20 ключевых сценариев опыта покупки<br/> и продажи на Авито
            </div>
          </div>
      </div>
    </div>
  </main>
</template>

<script>
import MainProgress from '@/components/MainProgress'
import ScenariosBlock from '@/components/ScenariosBlock'

export default {
  created () {
    document.title = "22 ключевых сценариев опыта  покупки и продажи на Авито";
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
 .header {
   width: 100%;
 }

 @media screen and (width >= 700px) {
  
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


}

@media screen and (width  < 700px) {
  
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
   padding: 35px 16px 16px 16px;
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
