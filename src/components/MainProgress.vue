<template>
 

   <div  class="progress-block" align="left"  ref="progressBlock">
     <h3>{{ t('progress-bar-header') }}</h3>

     <v-progress-linear
                  bg-color="surface-variant"
                  class="mb-6 main-progress-bar"
                  color="primary"
                  height="10"
                  :model-value="result.getMainProgress.completed"
                  buffer-value="2"
                  rounded="pill"
              ></v-progress-linear>
        
    <div class="progress-line-dots">
      <div class="v-timeline-divider__inner-dot bg-white">
          <i class="v-icon notranslate v-theme--dark v-icon--size-x-small" aria-hidden="true"><!----></i>
          <div class="progress-line-dot-item-text">
            <strong>0%</strong>
          </div>
      </div>
      <div class="progress-line-dot-item">
       
      </div>
      <div class="v-timeline-divider__inner-dot bg-white">
        <i class="v-icon notranslate v-theme--dark v-icon--size-x-small" aria-hidden="true"><!----></i>
        <div class="progress-line-dot-item-text progress-text-to-hide">
            <strong>25%</strong>
          </div>
      </div>
      <div class="progress-line-dot-item">
      </div>
      <div class="v-timeline-divider__inner-dot bg-white">
        <i class="v-icon notranslate v-theme--dark v-icon--size-x-small" aria-hidden="true"><!----></i>
        <div class="progress-line-dot-item-text  progress-text-to-hide">
            <strong>50%</strong>
          </div>
      </div>
      <div class="progress-line-dot-item">
      </div>
      <div class="v-timeline-divider__inner-dot bg-white">
        <i class="v-icon notranslate v-theme--dark v-icon--size-x-small" aria-hidden="true"><!----></i>
        <div class="progress-line-dot-item-text  progress-text-to-hide seventy-five-percent-text">
            <strong>75%</strong>
          </div>
      </div>
      <div class="progress-line-dot-item">
      </div>
      <div class="v-timeline-divider__inner-dot bg-white">
        <i class="v-icon notranslate v-theme--dark v-icon--size-x-small" aria-hidden="true"><!----></i>
        <div class="progress-line-dot-item-text last-dot-text">
            <strong>100% {{ t('fixed') }}</strong>
          </div>
      </div>
    </div>   
  

    <div v-if="loading" class="loading">Loading...</div>

    <div v-else-if="error" class="error">{{ error }}</div>
    <div v-else-if="result" class="v-timeline--completed" :style="{ width: result.getMainProgress.completed + '%'}" >
  
    </div>

   </div>

</template>

<script>
import gql from 'graphql-tag'
import {useQuery} from "@vue/apollo-composable";
import { useI18n } from 'vue-i18n';


const MainProgress = gql`
   query MainProgress {
    getMainProgress {
      all
      completed
      percent
    }
  }
`;

export default {
  data() {
    return {
      sWidth: null
    };
  },
  mounted() {
    const progressBlock = this.$refs.progressBlock

    console.log('inner width is: ' + progressBlock.clientWidth)
    this.sWidth =  'calc( 10% + ' + progressBlock.clientWidth+ 'px)';
  },
  setup() {

    const { result, loading, error} = useQuery(MainProgress);
    const { t, locale } = useI18n();
    return {
      result, loading, error, t, locale
    }
  },
  apollo: {
    scenarios: {
      // GraphQL query
      query: MainProgress,
      loadingKey: 'loading',
    },
  },
}
</script>

<style>
/*background: linear-gradient(90deg, #468648 0%, #7ACD7C 100%);
*/

.progress-block {
  background-color: #171717;
  border-radius: 20px;
  color: #fff !important;
  height: 210px;
}

.progress-block h3{
  font-family: Aeroport;
  font-weight: 700;
  leading-trim: Cap height;
  line-height: 90%;
  color: #FFFFFF;
  text-align: left;
  letter-spacing: -4%;
}

.progress-line-dots{
  margin-top: -33px;
  display: flex;
}

.progress-line-dots div.v-timeline-divider__inner-dot{
  width: 7px;
  height: 7px;
  position: relative;
  z-index: 100;
}

.progress-line-dots div.progress-line-dot-item{
  width: 25%;
  height: 7px;
}

.v-timeline--horizontal .v-timeline-divider__after {
  height: 10px;
}
.v-timeline--horizontal .v-timeline-divider__before {
  height: 10px;
}

.progress-line-dot-item-text {
  font-family: 'Manrope-Medium';
  font-size: 18px !important;
  leading-trim: Cap height;
  text-align: left;
  color: #FFFFFF;
  position: absolute;
}


@media screen and (width >= 700px ) and (width < 1200px) {
  .seventy-five-percent-text{
   display: none;
  }
}

@media screen and (width >= 700px) {


  .main-progress-bar{
    margin-top:30px;
  }

  .progress-line-dot-item-text {
    margin-top: 90px;
    margin-left: 20px;
  }


  .progress-line-dot-item-text strong {
    font-family: Aeroport;
    font-size: 24px;
  }
  .progress-block {
    padding: 20px 35px;
    margin: 0px 32px 65px;
    height: 210px;
  }

  .progress-block h3{
    font-size: 36px;
    padding:10px 0;
  }
  .last-dot-text{
    margin-left: -170px;
    width: 230px;
  }
}

@media screen and (width <700px) {


  .progress-line-dot-item-text {
    margin-top: 46px;
    margin-left: 16px;
  }

  .main-progress-bar{
    margin-top:14px;
  }

  .progress-line-dot-item-text strong {
    font-family: Aeroport;
    font-size: 15px;
    line-height: 100%;
  }

  .progress-block {
    padding: 24px 20px;
    margin: 0px 16px 32px;
    height: 130px; 
  }


  .progress-block h3{
    font-size: 20px;
    padding:10px 0;
  }

  .progress-text-to-hide {
    display: none !important;
  }

  .last-dot-text {
    margin-left: -150px;
    width: 133px;
  }
}

.progress-block .bg-primary {
  background: linear-gradient(90deg, #468648 0%, #7ACD7C 100%) !important;
}


.progress-block .v-icon {
  color: #FFFFFF !important;
}

.v-timeline .v-timeline-divider__dot {
  background: #ffffff;
}

</style>