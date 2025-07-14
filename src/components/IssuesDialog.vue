<template>
  <v-dialog
      v-model="issueModal"
      class="issues-dialog-modal"
      width="800"
      scrollable="true"
  >

    <div  class="issues-dialog">
      <div class="dialog-close" align="right">
        <img src="@/assets/close-icon.svg" @click="issueModal = false" />
      </div>
      <div class="dialog-description">
        <v-row justify="left">
          <v-col cols="auto">
            <div class="category-badge">{{ category.name }}</div>
          </v-col>
        </v-row>
        <h1>  {{ scenario.title[locale] }}</h1>
        <div class="scenario-description">
          {{ scenario.description[locale] }}
        </div>
        <div class="issues-dialog-progress">
          <v-row justify="left" class="status-filter-line">
            <v-col cols="auto">
              <span class="issues-dialog-progress-status">
                {{ t('progress-bar-text', { completed: scenario.issues.completed, all: scenario.issues.all }) }}
              </span>&nbsp;
              &nbsp;<span class="issues-dialog-progress-status-percents">
                  {{ scenario.issues.percent }}%
               </span>
            </v-col>
            <v-col cols="6" align="right" class="mobile-hide">
              <v-row justify="end" >
                <span class="issues-dialog-swith-label">{{ t('only-completed') }}</span>&nbsp;&nbsp;
                  <v-switch
                      hide-details
                      color="success"
                      v-model="onlyCompleted"
                      @change="loadIssues(category, scenario)"
                  >
                  </v-switch>

              </v-row>
            </v-col>
          </v-row>
          <v-row justify="left">
            <v-col cols="12">
              <v-progress-linear
                  bg-color="surface-variant"
                  class="mb-6"
                  color="primary"
                  height="6"
                  :model-value="scenario.issues.percent"
                  buffer-value="2"
                  rounded="pill"
              ></v-progress-linear>
            </v-col>
          </v-row>
          <v-row  class="mobile-show status-filter-line">
            <v-col cols="auto">
              <span class="issues-dialog-swith-label">{{ t('only-completed') }}</span>&nbsp;&nbsp;
            </v-col>
            <v-col cols="4">
              <v-switch
                      hide-details
                      color="success"
                      v-model="onlyCompleted"
                      @change="loadIssues(category, scenario)"
                  >
                  </v-switch>
            </v-col>
          </v-row>
        </div>
      </div>
      <div v-if="loading" class="loading" align="center">{{ t('loading') }}</div>
      <div v-else-if="error" class="error">{{ error }}</div>
      <DialogList v-else-if="result" :issues="result.getScenarioIssues" />
    </div>
  </v-dialog>
</template>

<script>
import { ref } from 'vue'
import DialogList from '@/components/Issues/DialogList';
import gql from "graphql-tag";
import {useQuery} from "@vue/apollo-composable";
import { useI18n } from 'vue-i18n';

const DialogContent = gql`
  query ExampleQuery($Key: String!, $Completed: Boolean) {
    getScenarioIssues(ScenarioKey: $Key, onlyCompleted: $Completed) {
        label
        jira
        description
        status
        platforms
        link
        photo
    }
  }
`;

export default {
  mounted() {
    // Emits on mount
    this.emitInterface();
  },
  components: {
    DialogList
  },
  data() {
    return {
      category: null,
      scenario: null,
      result: null,
      loading: null,
      error: null,
    }
  },
  setup() {
    const issueModal = ref(null)
    const onlyCompleted =  ref(false);
    const { t, locale } = useI18n();
    return {
      issueModal,
      onlyCompleted,
      t,
      locale
    }

  },
  methods: {
    loadIssues(category, scenario) {
      this.issueModal = true
      this.category = category
      this.scenario = scenario

      const { result, loading, error} =  useQuery(DialogContent,
        {
          Key: scenario.key,
          Completed: this.onlyCompleted
        });


      this.result = result;
      this.loading = loading;
      this.error = error
    },
    /**
     * Emitting an interface with callable methods from outside
     */
    emitInterface() {
      this.$emit("interface", {
        openIssues: (category, scenario) => this.loadIssues(category, scenario)
      });
    }
  },
  apollo: {
    scenarios: {
      // GraphQL query
      query: DialogContent,
      loadingKey: 'loading',
    },
  },
}
</script>

<style>

@media screen and (width >= 700px) {
  .v-overlay{
    backdrop-filter: blur(5px);
  }


  .issues-dialog {
    max-width: 800px;
    min-width: 350px;
    border-radius: 24px;
  }

  .dialog-description {
    padding: 0  80px;
  }

  .mobile-show{
    display: none;
  }
}

@media screen and (width < 700px) {
  .issues-dialog-modal {
    width: 100%;
  }
  .issues-dialog-modal .v-overlay__content{
    padding: 0px;
    margin: 0px;
    width: 100%;
    height: 100%;
    max-width: 100%;
    min-width: 100%;
    max-height:100%;
    min-height:100%;
    background-color: #171717;
  }
  
  .issues-dialog {
    width: 100%;
  }

  .dialog-close{
    position: absolute;
    right: 0px;
  }

  .category-badge{
    margin-top: 24px;
  }

  .dialog-description{
    padding: 0  16px;
  }

  .mobile-hide{
    display: none;
  }

  .mobile-show{
    display: flex;
    margin: 0px !important;
  }

}

.category-badge {
  font-family: 'Manrope-Medium';
  font-weight: 500;
  font-size: 15px;
  line-height: 20px;
  letter-spacing: 0%;
  padding:  12px 16px;
  background-color: #292929;
  border-radius: 24px;
  height: 44px;
  min-width: 81px;
}

.issues-dialog h1 {
  font-family: Aeroport;
  font-weight: 500;
  font-size: 56px;
  leading-trim: Cap height;
  line-height: 90%;
  letter-spacing: -0.02em;
  padding: 32px 0;
}
.dialog-close{
  padding: 24px;
}
.dialog-close img{
  cursor: pointer;
}
.issues-dialog {
  background-color: #171717;
  overflow-y:auto;
}


.dialog-description .v-btn {
  padding: 20px;
  background-color: #292929;
  height: 64px;
  border-radius: 32px !important;
}

.dialog-description .v-btn:hover {
  background-color: #292929;
}

.dialog-description .v-btn__content {
  font-family: 'Manrope-Medium';
  font-weight: 500;
  font-size: 18px;
  line-height: 22px;
  text-transform:none;
  color: #FFFFFF;
  letter-spacing: -4%;
}

.scenario-description {
  font-family: 'Manrope-Medium';
  font-weight: 500;
  font-size: 18px;
  leading-trim: Cap height;
  line-height: 126%;
  letter-spacing: 0%;
  padding-bottom: 57px;
}

.issues-dialog-progress-status {
  font-family: Aeroport;
  font-weight: 700;
  font-size: 20px;
  line-height: 100%;
  letter-spacing: -2%;

}


.issues-dialog-progress-status-percents{
  font-family: Aeroport;
  font-weight: 500;
  font-size: 20px;
  line-height: 100%;
  letter-spacing: -2%;
  opacity: 0.5;
}

.status-filter-line .v-selection-control {
  height: 21px;
  min-height: 21px !important;
}


.status-filter-line{
  height: 20px;
  margin: 0;
  line-height: 20px;
}

.issues-dialog-swith-label {
  font-family: 'Manrope-Medium';
  font-weight: 500;
  font-size: 12px;
  leading-trim: Cap height;
  letter-spacing: 0%;
  text-align: right;
  opacity: 0.5;
}

.status-filter-line .v-row{
  margin: 0;
}

.status-filter-line div{
  height: 20px;
  padding: 0;
}

.issues-dialog-progress .bg-primary {
  background: linear-gradient(90deg, #468648 0%, #7ACD7C 100%) !important;
}


</style>