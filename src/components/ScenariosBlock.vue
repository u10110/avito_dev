<template>
  <FilterRow/>
  <hr />
  <div v-if="loading" class="loading">Loading...</div>

  <div v-if="error" class="error">{{ error }}</div>

  <template v-if="result">
    <div  v-for="category in result.getMainPageScenarios" :key="category.name">
      <div class="scenarios-category-title">
        <v-row justify="left">
          <v-col cols="6"><h3>{{category.name}}&nbsp;&nbsp;<span>{{category.scenarios.length}}</span></h3></v-col>
          <v-col cols="6">
            <div class="scenarios-less-count">
              Осталось {{  category.issues.completed }} проблем из {{  category.issues.all }}
            </div>
          </v-col>
        </v-row>
      </div>
      <div align="left" class="scenarios-list">
        <template v-for="scenario in category.scenarios" :key="scenario.img">
          <div>
            <CardBlock
                class="cursor-pointer"
                @click="openIssues(1)"
                :img="scenario.img"
                :title="scenario.title"
                :description="scenario.description"
                :issues="scenario.issues"
            />
          </div>
        </template>
      </div>
      <div style="clear: both"></div>
      <hr class="scenario-category-separator"/>
    </div>
  </template>
  <div class="scenarios-dialog">
    <IssuesDialog @interface="getChildInterface"/>
  </div>
</template>

<script>
import gql from 'graphql-tag'
import FilterRow from '@/components/Scenarios/FilterRow';
import CardBlock from '@/components/Scenarios/CardBlock';
import IssuesDialog from '@/components/IssuesDialog';
import { useQuery } from '@vue/apollo-composable'


const MainContent = gql`
   query MainContent {
    getMainPageScenarios {
      name
      issues {
        all
        completed
      }
      scenarios {
        key
        img
        title
        description
        issues {
          all
          completed
        }
      }
    }
  }
`;

export default {
  components: {
    FilterRow,
    CardBlock,
    IssuesDialog
  },
   setup() {
    const { result, loading, error} =  useQuery(MainContent);

    return {
      result,
      loading,
      error
    }
  },
  methods: {
    openIssues(scenario_id) {
      this.$options.childInterface.openIssues(scenario_id);
    },
    getChildInterface(childInterface) {
      this.$options.childInterface = childInterface;
    },

  },
  apollo: {
    // Local state 'posts' data will be updated
    // by the GraphQL query result
    posts: {
      // GraphQL query
      query: MainContent,
      // Will update the 'loading' attribute
      // +1 when a new query is loading
      // -1 when a query is completed
      loadingKey: 'loading',
    },
  },
}
</script>

<style>

hr {
  color: #292929;
}
.scenarios-category-title {
  padding: 35px 35px 13px;
  margin-top: 16px;
}
.scenarios-category-title h3{
  font-family: Aeroport;
  font-weight: 500;
  font-size: 40px;
  leading-trim: Cap height;
  line-height: 90%;
  letter-spacing: -4%;
  color: #FFFFFF;
  text-align: left;
}

.scenarios-category-title h3 span{
  opacity: 0.4;
}

.scenarios-less-count {
  font-family: 'Manrope-Medium';
  font-weight: 500;
  font-size: 18px;
  line-height: 40px;
  text-align: right;
  color: #FFFFFF;
  opacity: 0.5;
}

.scenarios-list {
  padding: 0 8px;
}

.scenarios-list > div {
  float: left;
  margin-left: 24px;
  margin-top: 24px;
}


.scenarios-dialog{
  position: absolute;
}

.scenario-category-separator{
  width: 1352px;
  margin: 110px 0 0px
}

</style>