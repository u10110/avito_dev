<template>
  <FilterRow @filterByCategory="setCategoryFilter"/>
  <section class="page">
  <div v-if="loading" class="loading" align="center" >Loading...</div>

  <div v-if="error" class="error" align="center" >{{ error }}</div>

  <template v-if="result" >
    <div id="scenarios-scroll-container">
      <div  v-for="(category, index) in result.getMainPageScenarios" :key="category.name" :id="('category_' + index)">
        <div class="scenarios-category-title">
          <v-row justify="left">
            <v-col cols="auto"><h3>{{category.name}}&nbsp;&nbsp;<span>{{category.scenarios.length}}</span></h3></v-col>
            <v-col cols="auto" class="ms-auto d-flex justify-end">
              <div class="scenarios-less-count">
                {{ t('issue-counter', { completed: category.issues.completed, all: category.issues.all }) }}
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
                  :title="(scenario.title[locale])"
                  :description="(scenario.description[locale])"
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
import { useI18n } from 'vue-i18n';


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
        title {
          ru
          en
        }
        description{
          ru
          en
        }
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
    const { t, locale } = useI18n();
    const { result, loading, error} =  useQuery(MainContent);

    return {
      result,
      loading,
      error,
      t,
      locale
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

@media screen and (width >= 700px) {
  .scenarios-category-title {
    padding: 35px 35px 13px;
    margin-top: 16px;
  }

  .scenarios-category-title h3{
    font-size: 40px;
  }

  .scenarios-less-count {
    font-size: 18px;
    line-height: 40px;
  }

  .scenarios-list > div {
    display:  flex;
    margin-left: 24px;
    margin-top: 24px;
  }
  .scenario-category-separator{
    margin: 110px 0 0px
  }
}


@media screen and (width < 700px) {
  .scenarios-category-title {
    padding: 16px 16px 13px;
    margin-top: 8px;
  }

  .scenarios-category-title  div.ms-auto {
    margin-inline-start:revert !important;
    width: 100%;
    justify-content: flex-start !important;
    padding: 0px 16px !important;
  }
  .scenarios-category-title h3{
    font-size: 23px;
  }

  .scenarios-less-count {
    font-size: 15px;
    line-height: 20px;
  }

  .scenarios-list > div {
    display:  flex;
    margin: 16px;
    width: 100%;
  }
  .scenario-category-separator{
    margin: 55px 0 0px
  }
}


.scenarios-category-title h3{
  font-family: Aeroport;
  font-weight: 500;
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
  text-align: right;
  color: #FFFFFF;
  opacity: 0.5;
}

.scenarios-list {
  display:  flex;
  align-items: stretch ;
  flex-direction: row ;
  flex-wrap: wrap;
}

.scenarios-list > div {
  display:  flex;
}

.scenario-category-separator{
    width: 90%;
    color: #FFFFFF;
    opacity: 0.2;
}

</style>