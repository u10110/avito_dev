<template>
   <div class="progress-block" >
     <h3>Наш прогресс</h3>
    <v-timeline align="start" side="end"  direction="horizontal" line-color="#292929">
      <v-timeline-item
          dot-color="white"
          size="x-small"
      >
        <div class="d-flex">
          <div>
            <strong>Старт</strong>
            <div class="text-caption mb-2">
              Q2'25
            </div>
          </div>
        </div>
      </v-timeline-item>

      <v-timeline-item
          dot-color="white"
          size="x-small"
      >
        <div class="d-flex">
          <div>
            <strong>15 проблем</strong>
            <div class="text-caption mb-2">
              Q3'25
            </div>
          </div>
        </div>
      </v-timeline-item>

      <v-timeline-item
          dot-color="white"
          size="x-small"
      >
        <div class="d-flex">
          <div>
            <strong>35 проблем</strong>
            <div class="text-caption mb-2">
              Q4'25
            </div>
          </div>
        </div>
      </v-timeline-item>

      <v-timeline-item
          dot-color="white"
          size="x-small"
      >
        <div class="d-flex">
          <div>
            <strong>55 проблем</strong>
            <div class="text-caption mb-2">
              Q1'26
            </div>
          </div>
        </div>
      </v-timeline-item>

      <v-timeline-item
          dot-color="white"
          size="x-small"
      >
        <div class="d-flex">
          <div>
            <strong>75+ проблем</strong>
            <div class="text-caption mb-2">
              Q2’26
            </div>
          </div>
        </div>
      </v-timeline-item>
      <div class="v-timeline--completed"></div>
    </v-timeline>

   </div>
</template>

<script>
//import gql from 'graphql-tag'

export default {
  setup() {


    // expose to template and other options API hooks
    return {
    }
  },
  apollo: {
  }
}
</script>

<style>
/*background: linear-gradient(90deg, #468648 0%, #7ACD7C 100%);
*/
.progress-block {
  background-color: #171717;
  padding: 20px 35px;
  border-radius: 20px;
  color: #FFFFFF !important;
  margin: 0px 32px;
}
.progress-block h3{
  font-family: Aeroport;
  font-weight: 700;
  font-size: 36px;
  leading-trim: Cap height;
  line-height: 90%;
  color: #FFFFFF;
  text-align: left;
  padding:20px 0 ;
  letter-spacing: -4%;
}
.v-timeline-divider__dot--size-x-small {
  width: 7px;
  height: 7px;
}
.v-timeline--horizontal .v-timeline-divider__after {
  height: 10px;
}
.v-timeline--horizontal .v-timeline-divider__before {
  height: 10px;
}

.v-timeline--horizontal .text-caption {
  font-family: 'Manrope-Medium';
  font-size: 18px !important;
  leading-trim: Cap height;
  text-align: left;
  opacity: 0.4;
}

.v-timeline--horizontal strong {
  font-family: Aeroport;
  font-size: 24px;
}


.v-timeline--completed {
  width: 16.7%;
  height:10px;
  background: linear-gradient(90deg, #468648 0%, #7ACD7C 100%) !important;
  border-radius: 5px;
  position: absolute;
  margin-top: 23px;
}

.progress-block .v-icon {
  color: #FFFFFF !important;
}


</style>