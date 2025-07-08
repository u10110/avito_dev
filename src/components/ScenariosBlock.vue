<template>
  <FilterRow @filterByCategory="setCategoryFilter"/>
  <section class="page">
  <div v-if="loading" class="loading" align="center" >Loading...</div>

  <div v-if="error" class="error" align="center" >{{ error }}</div>

  <template v-if="result" >
    <div id="scenarios-scroll-container">
      <div  v-for="category in result.getMainPageScenarios" :key="category.name" :id="category.name.replace(/[^A-zА-я]/ig, '').trim()">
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
                  @click="openIssues({name: category.name}, scenario)"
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
    </div>
  </template>
</section>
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

import * as VueScrollTo from 'vue-scrollto';


const MainContent = gql`
   query MainContent($Category: String) {
    getMainPageScenarios(CategoryLabel: $Category)  {
      name
      issues {
        all
        completed
        percent
      }
      scenarios {
        key
        img
        title
        description
        issues {
          all
          completed
          percent
        }
      }
    }
  }
`;

export default {
  components: {
    FilterRow,
    CardBlock,
    IssuesDialog,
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
    openIssues(category, scenario) {

      this.$options.childInterface.openIssues({
        ...category,
        name: category.name.replace( /[^A-zА-я]/ig, '')
      }, scenario);
    },
    getChildInterface(childInterface) {
      this.$options.childInterface = childInterface;
    },
    setCategoryFilter(category) {
      const options = {
          container: 'body',
          easing: 'ease-in',
          lazy: false,
          offset: -60,
          force: true,
          cancelable: true,
          x: false,
          y: true
      }
      if(category) {
        console.log(category)
        VueScrollTo.scrollTo('#' + category.replace( /[^A-zА-я]/ig, '').trim(), 500, options)
      }
    }
  },
  apollo: {
    scenarios: {
      // GraphQL query
      query: MainContent,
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
  display:  flex;
  align-items: stretch ;
  flex-direction: row ;
  flex-wrap: wrap;
}

.scenarios-list > div {
  display:  flex;
  margin-left: 24px;
  margin-top: 24px;
}

.scenario-category-separator{
  width: 1352px;
  color: #FFFFFF;
  opacity: 0.2;
  margin: 110px 0 0px
}

</style>