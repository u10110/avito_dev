<template>
  <div class="scenario-card">
    <div class="scenario-card-img">
      <div><img :src=img /></div>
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
                class="mb-6"
                color="primary"
                height="10"
                :model-value=issues.all
                :buffer-value=issues.completed
                rounded="pill"
            ></v-progress-linear>
            <v-progress-linear v-else
                               bg-color="surface-variant"
                               class="mb-6 no-completed"
                               color="primary"
                               height="10"
                               model-value="10"
                               buffer-value="2"
                               rounded="pill"
            ></v-progress-linear>
          </v-col>
          <v-col align="left" class="scenario-card-progress-descr">
            {{issues.completed}} из {{issues.all}} исправлено
          </v-col>
        </v-row>
      </div>
    </div>
  </div>
</template>
<script>
//import gql from 'graphql-tag'

export default {
  props: [
      'img',
      'title',
      'description',
      'issues'
  ],
  setup() {
    console.log()
    return {

    }
  }
}
</script>


<style>
.scenario-card {
  background-color: #171717;
  width:326px;
  border-radius: 24px;
}

.scenario-card-img div{
  width:326px;
  height:326px;
  border-radius: 1000px;
  background-color: #292929;
}


.scenario-card-body {
  padding: 20px;
  width:326px;
  height: 262px;
  color: #FFFFFF;
}

.scenario-card-body-text {
  min-height: 206px;
}

.scenario-card-body strong{
  font-family: Aeroport;
  font-weight: 700;
  font-size: 22px;
  line-height: 100%;
  letter-spacing: -2%;

}

.scenario-card-text {
  margin-top:10px;
  font-family: 'Manrope-Medium';
  font-weight: 500;
  font-size: 15px;
  line-height: 20px;
  letter-spacing: 0%;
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
