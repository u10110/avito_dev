<template>
  <div class="filter-container-wrapper" :sticky="sticky">
    <section class="page" >
      <div class="filter-container"  >
        <div v-if="loading" class="loading" align="center">Loading...</div>

        <div v-if="error" class="error" align="center" >{{ error }}</div>

        <v-row v-if="result" justify="left" class="flex-nowrap">
          <v-col cols="auto" class="d-flex justify-center" v-for="(category, index) in result.getCategories" :key="index">
            <a :href="('#category_' + index)" @click="(event) => filterScenarios('category_' + index, event)" >
              <v-btn-toggle v-model="toggle_exclusive">
                <v-btn rounded="xl" size="x-large"  tonal block  :value=category.name >
                  {{ category.name }}
                  <span>
                    {{  category.scenariosCount }}
                  </span>
                </v-btn>
              
              </v-btn-toggle>
            </a>
          </v-col>
        </v-row>
      </div>
    </section>
  </div>
 
</template>



<script>
import gql from 'graphql-tag'
import {useQuery} from "@vue/apollo-composable";
import { ref } from 'vue'

const categoriesList = gql`
   query categoriesList {
    getCategories {
      name
      scenariosCount
    }
  }
`;


export default {
  setup() {
    const selectedFilter = ref(null)
    const { result, loading, error} =  useQuery(categoriesList);

    return {
      selectedFilter,
      result,
      loading,
      error,
    }
  },
  data () {
    return {
      toggle_exclusive: 2
    }
  },
  methods: {
    filterScenarios(category, event) {

      if( this.selectedFilter === category ) {
        this.selectedFilter = null;
        event.preventDefault();
      } else {
        this.selectedFilter = category
      }

    }
  },
  apollo: {
    categories: {
      query: categoriesList,
      loadingKey: 'loading',
    },
  },
}
</script>

<style>
@media screen and (width >= 700px) {
  .filter-container {
      padding: 25px 65px 25px 45px;
  }
  
  .filter-container .v-btn {
    padding: 20px;
    height: 64px;
    border-radius: 32px !important;
  }

  .filter-container .v-btn-group--density-default.v-btn-group{
    height: 64px;
  }

  .filter-container .v-btn__content {
    font-size: 18px;
    line-height: 22px;

  }

  .filter-container .flex-nowrap {
    flex-wrap: wrap !important;
  }
}

@media screen and (width < 700px) {
  .filter-container{
    overflow-x: auto;
    padding: 25px 16px 25px 16px;
  }
   
  .filter-container .v-btn {
    padding: 10px;
    height: 36px;
    border-radius: 32px !important;
  }

  .filter-container .v-btn-group--density-default.v-btn-group{
    height: 36px;
  }

  .filter-container .v-btn__content {
    font-size: 13px;
    line-height: 16px;
  }

  .filter-container .v-col {
    padding:6px;
  }
}

.filter-container-wrapper {
  position: sticky;
  width: 100%;
  top: 0;
  z-index: 10000;
  background-color: black;
  border-bottom: 1px solid #292929;
}


.filter-container a {
  text-decoration: none;
  cursor: pointer;
}

.filter-container .v-btn__content {
  font-family: 'Manrope-Medium';
  font-weight: 500;
  text-transform:none;
  color: #FFFFFF;
  letter-spacing: -0.02em;

}
.filter-container .v-btn__content span{
  margin-left: 5px;
  opacity: 0.4;
}


.filter-container .v-btn {
  background-color: #292929;
}

.filter-container .v-btn.v-btn--active {
  background-color: #FFFFFF;

}

.filter-container .v-btn.v-btn--active .v-btn__content {
  color: #000;

}





</style>