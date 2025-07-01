<template>
  <div class="filter-container">
    <div v-if="loading" class="loading" align="center">Loading...</div>

    <div v-if="error" class="error" align="center" >{{ error }}</div>

    <v-row v-if="result" justify="left">
      <v-col cols="auto" v-for="(category, index) in result.getCategories" :key="index">
        <v-btn-toggle v-model="toggle_exclusive">
          <v-btn rounded="xl" size="x-large"  @click="filterScenarios(category.name)" tonal block  :value=category.name >
            {{ category.name }}
            <span>
              {{  category.scenariosCount }}
            </span>
          </v-btn>
        </v-btn-toggle>
      </v-col>
    </v-row>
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
    filterScenarios(category) {

      if( this.selectedFilter === category ) {
        this.selectedFilter = null;
        this.$emit('filterByCategory')
      } else {
        this.selectedFilter = category
        this.$emit('filterByCategory', category)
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
.filter-container{
  padding: 85px  0 25px 35px;
}

.filter-container .v-btn__content {
  font-family: 'Manrope-Medium';
  font-weight: 500;
  font-size: 18px;
  line-height: 22px;
  text-transform:none;
  color: #FFFFFF;
  letter-spacing: -4%;
}
.filter-container .v-btn__content span{
  margin-left: 5px;
  opacity: 0.4;
}


.filter-container .v-btn {
  padding: 20px;
  background-color: #292929;
  height: 64px;
  border-radius: 32px !important;
}

</style>