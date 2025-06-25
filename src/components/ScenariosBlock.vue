<template>
  <FilterRow/>
  <hr />
  <template v-for="category in scenariosCategory" :key="category.name">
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
          />
        </div>
      </template>
    </div>
    <div style="clear: both"></div>
    <hr class="scenario-category-separator"/>
  </template>
  <div class="scenarios-dialog">
    <IssuesDialog @interface="getChildInterface"/>
  </div>
</template>

<script>
//import gql from 'graphql-tag'
import FilterRow from '@/components/Scenarios/FilterRow';
import CardBlock from '@/components/Scenarios/CardBlock';
import IssuesDialog from '@/components/IssuesDialog';
import { ref } from 'vue'

export default {
  components: {
    FilterRow,
    CardBlock,
    IssuesDialog
  },

  setup() {
    const scenariosCategory = ref([{
        name: '📦 Goods',
        issues: { all: 12, completed: 8},
        scenarios: [
          {
            img: require('@/assets/scenarios/goods_screwdriver.png'),
            title: 'Покупка шуруповерта',
            description: 'Я хочу купить шуруповерт, заберу в ПВЗ'
          },
          {
            img: require('@/assets/scenarios/sell_phone.png'),
            title: 'Продажа телефона',
            description: 'Я хочу быстро и по справедливой цене продать свой б/у смартфон, готов отправить доставкой'
          },
          {
            img: require('@/assets/scenarios/buy_tiers.png'),
            title: 'Покупка шин',
            description: 'Как владелец Nissan Skyline, я хочу купить 4 новых летних шины для модели 2001 2.5 AT, с самовывозом у продавца.'
          },
          {
            img: require('@/assets/scenarios/sell_clothes.png'),
            title: 'Продажа одежды',
            description: 'Я хочу продать свою аккуратно поношенную одежду (1–2 года) за максимальную цену с включённой доставкой, чтобы обновить гардероб.'
          }
        ]
    },
      {
        name: '🏠 Real Estate',
        issues: { all: 6, completed: 6},
        scenarios: [
          {
            img: require('@/assets/scenarios/sell_appart_decined.png'),
            title: 'Отклонено объявление о продаже квартиры',
            description: 'Как продавец Pro, я хочу понять, почему моё объявление о квартире в Нижнем Новгороде было отклонено, чтобы устранить проблему и опубликовать заново.'
          },
          {
            img: require('@/assets/scenarios/rent_apprt_holyday.png'),
            title: 'Аренда дома для праздника',
            description: 'Как покупатель, я хочу снять квартиру для двоих на 2 дня в Москве возле интересного мне места с заездом завтра'
          }
        ]
      },
      {
        name: '👷🏼‍♂  Jobs',
        issues: { all: 4, completed: 4},
        scenarios: [
          {
            img: require('@/assets/scenarios/search_office_job.png'),
            title: 'Поиск стабильной офисной работы',
            description: 'Как опытный специалист, я хочу найти офисную работу в стабильной и ' +
                'надёжной компании по своей основной или смежной специальности (в соответствии с резюме), чтобы ' +
                'получить должность с зарплатой не ниже 25 000 ₽ и подходящим форматом работы.'
          },
          {
            img: require('@/assets/scenarios/rent_taxi_car_for_new_job.png'),
            title: 'Аренда машины для начала работы в такси',
            description: 'Как новый водитель без автомобиля, я хочу арендовать хорошо обслуживаемое транспортное средство по доступной цене, чтобы начать работать в такси/доставке без высоких первоначальных затрат.'
          }
        ]
      }
    ]);
    return {
      scenariosCategory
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
  }
}
</script>

<style>

hr {
  color: #292929;
}
.scenarios-category-title {
  padding: 35px;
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
  padding: 0 32px;
}

.scenarios-list > div {
  float: left;
  margin-right: 24px;
}

.scenarios-list > div:nth-child(4) {
  margin-right: 0px;
}

.scenarios-dialog{
  position: absolute;
}

.scenario-category-separator{
  width: 1352px;
  margin: 110px 0 0px
}

</style>