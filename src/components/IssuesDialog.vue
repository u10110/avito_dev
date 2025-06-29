<template>
  <v-dialog
      v-model="issueModal"
      width="800"
      scrollable="true"
  >
    <div v-if="loading" class="loading">Loading...</div>

    <div v-else-if="error" class="error">{{ error }}</div>

    <div  v-else class="issues-dialog">
      <div class="dialog-close" align="right">
        <img src="@/assets/close-icon.svg" @click="issueModal = false" />
      </div>
      <div class="dialog-description">
        <v-row justify="left">
          <v-col cols="auto">
            <v-btn rounded="xl" size="x-large" >{{ category.name }}</v-btn>
          </v-col>
        </v-row>
        <h1>  {{ scenario.title }}</h1>
        <div class="scenario-description">
          {{ scenario.description }}
        </div>
        <div class="issues-dialog-progress">
          <v-row justify="left" class="status-filter-line">
            <v-col cols="6">
              <span class="issues-dialog-progress-status">
                {{ scenario.issues.completed }} из
                {{ scenario.issues.all }} исправлено</span>&nbsp;
              &nbsp;<span class="issues-dialog-progress-status-percents">
                  {{ Math.ceil(scenario.issues.all/100 * scenario.issues.completed) }}%
               </span>
            </v-col>
            <v-col cols="6" align="right">
              <v-row justify="end" >
                <span class="issues-dialog-swith-label">Только исправленные</span>&nbsp;&nbsp;
                  <v-switch
                      hide-details
                      v-model="onlyCompeted">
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
                  model-value="{{ Math.ceil(scenario.issues.all/100 * scenario.issues.completed) }}"
                  buffer-value="2"
                  rounded="pill"
              ></v-progress-linear>
            </v-col>
          </v-row>
        </div>
      </div>
      <DialogList :issues="result.getScenarioIssues" />
    </div>
  </v-dialog>
</template>

<script>
import { ref } from 'vue'
import DialogList from '@/components/Issues/DialogList';
import gql from "graphql-tag";
import {useQuery} from "@vue/apollo-composable";

const DialogContent = gql`
  query DialogContent ($Key: String) {
    getScenarioIssues (ScenarioKey: $Key) {
        label
        jira
        description
        status
        platforms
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
  setup() {
    const issueModal = ref(null)
    const category = ref(null)
    const scenario = ref(null)
    const onlyCompleted = false;
    const result = ref(null)
    const loading = ref(null)
    const error = ref(null)


    return {
      issueModal,
      category,
      scenario,
      onlyCompleted,
      result,
      loading,
      error
    }

  },
  methods: {
    openIssues(category, scenario) {
      this.issueModal = true
      this.category = category
      this.scenario = scenario

      const { result, loading, error} =  useQuery(DialogContent,
          {
            Key: scenario.key,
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
        openIssues: (category, scenario) => this.openIssues(category, scenario)
      });
    }
  },
  apollo: {
  }
}
</script>

<style>
.v-overlay{
  backdrop-filter: blur(5px);
}
.issues-dialog h1 {
  font-family: Aeroport;
  font-weight: 500;
  font-size: 56px;
  leading-trim: Cap height;
  line-height: 90%;
  letter-spacing: -4%;
  padding: 32px 0;
}
.dialog-close{
  padding: 24px;
}
.dialog-close img{
  cursor: pointer;
}
.issues-dialog {
  width: 800px;
  background-color: #171717;
  border-radius: 24px;
  overflow-y:auto;
}

.dialog-description {
  padding: 0  80px;
}

.dialog-description .v-btn {
  padding: 20px;
  background-color: #292929;
  height: 64px;
  border-radius: 32px !important;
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