<template>
  <FilterRow/>
  <hr />
  <div class="scenarios-filter-title">

    <v-row justify="left">
      <v-col cols="6"><h3>📦 &nbsp;Goods  &nbsp; <span>4</span></h3></v-col>
      <v-col cols="6"><div class="scenarios-less-count">Осталось 12 проблем из 20</div></v-col>
    </v-row>

  </div>
  <div align="left">
    <CardBlock class="cursor-pointer" @click="openIssues(1)"/>
  </div>
  <div class="scenarios-dialog">
    <IssuesDialog @interface="getChildInterface"/>
  </div>
</template>

<script>
//import gql from 'graphql-tag'
import FilterRow from '@/components/Scenarios/FilterRow';
import CardBlock from '@/components/Scenarios/CardBlock';
import IssuesDialog from '@/components/IssuesDialog';


export default {
  components: {
    FilterRow,
    CardBlock,
    IssuesDialog
  },
  childInterface: {
    openIssues: () => {}
  },
  setup() {
    // expose to template and other options API hooks
    return {
    }
  },
  methods: {
    openIssues() {
      this.$options.childInterface.openIssues();
    },
    getChildInterface(childInterface) {
      this.$options.childInterface = childInterface;
    },

  },
  apollo: {
  }
}
</script>

<style>

hr {
  color: #292929;
}
.scenarios-filter-title {
  padding: 35px;
}
.scenarios-filter-title h3{
  font-family: Aeroport;
  font-weight: 500;
  font-size: 40px;
  leading-trim: Cap height;
  line-height: 90%;
  letter-spacing: -4%;
  color: #FFFFFF;
  text-align: left;
}

.scenarios-filter-title h3 span{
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

.scenarios-dialog{
  position: absolute;
}

</style>