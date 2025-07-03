<template>
   <div v-if="loading" class="loading">Loading...</div>

   <div v-else-if="error" class="error">{{ error }}</div>

   <div v-else-if="result" class="progress-block" >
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
      <div class="v-timeline--completed" :style="{ width: result.getMainProgress.completed + '%'}" ></div>
    </v-timeline>

   </div>
</template>

<script>
import gql from 'graphql-tag'
import {useQuery} from "@vue/apollo-composable";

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
  setup() {
    const { result, loading, error} = useQuery(MainProgress);

    return {
      result, loading, error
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
  padding: 20px 35px;
  border-radius: 20px;
  color: #FFFFFF !important;
  margin: 0px 32px 65px;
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
  height:10px;
  background: linear-gradient(90deg, #468648 0%, #7ACD7C 100%) !important;
  border-radius: 5px;
  position: absolute;
  margin-top: 22px;
}

.progress-block .v-icon {
  color: #FFFFFF !important;
}

.v-timeline .v-timeline-divider__dot {
  background: #ffffff;
}

</style>