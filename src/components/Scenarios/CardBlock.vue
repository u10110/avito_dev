<template>
  <div class="scenario-card">
    <div class="scenario-card-img">
      <div align="center"><img :src=img /></div>
    </div>
    <hr/>
    <div class="scenario-card-body" >
      <div  class="scenario-card-body-text"  >
        <strong>{{ title }}</strong>
        <div class="scenario-card-text">
          {{ description }}
        </div>
      </div>

      <div class="scenario-card-progress">
        <v-row
            align="start"
            no-gutters
        >
          <v-col cols="3"  align="center" class="scenario-card-progress-small">
            <v-progress-linear v-if="issues.completed > 0"
                bg-color="surface-variant"
                color="primary"
                height="10"
                :model-value=issues.percent
                rounded="pill"
            ></v-progress-linear>
            <v-progress-linear v-else
                               bg-color="surface-variant"
                               class="no-completed"
                               color="primary"
                               height="10"
                               model-value="10"
                               buffer-value="2"
                               rounded="pill"
            ></v-progress-linear>
          </v-col>
          <v-col align="left" class="scenario-card-progress-descr">
            {{t('progress-bar-text', { completed: issues.completed, all: issues.all })}}
          </v-col>
        </v-row>
      </div>
    </div>
  </div>
</template>
<script>
//import gql from 'graphql-tag'
import { useI18n } from 'vue-i18n';
export default {
  props: [
      'img',
      'title',
      'description',
      'issues'
  ],
  setup() {
    const { t } = useI18n();
    return {
      t
    }
  }
}
</script>


<style>
@media screen and (width >= 700px) {
  .scenario-card {
    width:326px;
  }
  .scenario-card-img{
    width:326px;
    height:326px;
  }
  .scenario-card-body {
    padding: 20px;
    width:326px;
    height: calc(100% - 326px);
    display: flex;
    flex-direction: column;
    justify-content: flex-end;
  }
  .scenario-card-body-text {
    min-height: 206px;
  }
  .scenario-card-text{
    margin-top:10px;
  }
}
 
@media screen and (width < 700px) {
  .scenario-card {
    width:100%;

  }
  .scenario-card-img{
    width:100%;
    height:163px;
  }

  .scenario-card-img img {
    height:163px;
  
  }
  .scenario-card-body {
    padding: 20px;
    width:100%;
  }
  .scenario-card-text{
    margin-top:5px;
  }
}

.scenario-card {
  background-color: #171717;
  border-radius: 24px;
}



.scenario-card-body {
  color: #FFFFFF;
}



.scenario-card-body strong{
  font-family: Aeroport;
  font-weight: 700;
  font-size: 22px;
  line-height: 100%;
  letter-spacing: -2%;

}

.scenario-card-text {
  font-family: 'Manrope-Medium';
  font-weight: 500;
  font-size: 15px;
  line-height: 20px;
  letter-spacing: 0%;
}

.scenario-card-progress {
  margin-top: 36px;
}

.scenario-card-progress-descr {
  padding-left: 15px !important;
  font-family: 'Manrope-Medium';
  font-weight: 500;
  font-size: 13px;
  line-height: 16px;
  letter-spacing: 0%;
  opacity: 0.5;
}
.scenario-card-progress-small {
  margin-top:5px;
}

.scenario-card-progress-small .bg-primary {
  background: linear-gradient(90deg, #468648 0%, #7ACD7C 100%) !important;
}

.scenario-card-progress-small .no-completed .bg-primary {
  background: #F2416B !important;
}

</style>
