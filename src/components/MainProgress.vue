<template>
   <div v-if="loading" class="loading">Loading...</div>

   <div v-else-if="error" class="error">{{ error }}</div>

   <div v-else-if="result" class="progress-block" >
     <h3>{{ t('progress-bar-header') }}</h3>
    <v-timeline align="start" side="end"  direction="horizontal" line-color="#292929">
      <v-timeline-item
          dot-color="white"
          size="x-small"
      >
        <div class="d-flex">
          <div>
            <strong>0%</strong>
          </div>
        </div>
      </v-timeline-item>

      <v-timeline-item
          dot-color="white"
          size="x-small"
      >
        <div class="d-flex progress-text-to-hide">
          <div>
            <strong>25%</strong>
          </div>
        </div>
      </v-timeline-item>

      <v-timeline-item
          dot-color="white"
          size="x-small"
      >
        <div class="d-flex progress-text-to-hide">
          <div>
            <strong>50%</strong>
          </div>
        </div>
      </v-timeline-item>

      <v-timeline-item
          dot-color="white"
          size="x-small"
      >
        <div class="d-flex progress-text-to-hide">
          <div>
            <strong>75%</strong>
          </div>
        </div>
      </v-timeline-item>

      <v-timeline-item
          dot-color="white"
          size="x-small"
      >
        <div class="d-flex">
          <div>
            <strong>100% {{ t('fixed') }}</strong>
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
  color: #FFFFFF !important;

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


@media screen and (width >= 700px) {
  .v-timeline--horizontal strong {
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
}

@media screen and (width <700px) {
  .v-timeline--horizontal strong {
    font-family: Aeroport;
    font-size: 15px;
    line-height: 100%;
  }

  .progress-block {
    padding: 24px 20px;
    margin: 0px 16px 32px;
  }


  .progress-block h3{
    font-size: 20px;
    padding:10px 0;
  }

  .progress-text-to-hide {
    display: none !important;
  }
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