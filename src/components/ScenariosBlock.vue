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
            title: 'Аренда машины для начала работы в такси',
            description: 'Как новый водитель без автомобиля, я хочу арендовать хорошо обслуживаемое транспортное средство по доступной цене, чтобы начать работать в такси/доставке без высоких первоначальных затрат.'
          }
        ]
      },
      {
        name: '🚗  Auto',
        issues: { all: 8, completed: 8},
        scenarios: [
          {
            img: require('@/assets/scenarios/search_car.png'),
            title: 'Подбор автомобиля под задачи и бюджет',
            description: 'Как покупатель, я хочу найти наиболее подходящую машину для моих задач и бюджета, ' +
                'чтобы определить точные параметры: марку, модель, модификацию, поколение.'
          },
          {
            img: require('@/assets/scenarios/sell_auto.png'),
            title: 'Продажа авто без лишних контактов и торга',
            description: 'Как продавец, я хочу продать машину в деловом формате, с минимальным взаимодействием с ' +
                'покупателем и без торга на месте (с подтверждением владения).'
          },
          {
            img: require('@/assets/scenarios/search_auto_dealers.png'),
            title: 'Покупка подержанного авто у дилера',
            description: 'Как покупатель, я хочу приобрести подержанный автомобиль у официального' +
                ' дилера (включая Avito Select) в пределах бюджета 2,5 млн ₽.'
          },
          {
            img: require('@/assets/scenarios/sell_auto_auction.png'),
            title: 'Продажа автомобиля через аукцион',
            description: 'Как продавец, я хочу продать свой автомобиль через аукцион'
          }
        ]
      },
      {
        name: '💅🏼  Services',
        issues: { all: 6, completed: 6},
        scenarios: [
          {
            img: require('@/assets/scenarios/manikur_near_house.png'),
            title: 'Запись на маникюр рядом с домом',
            description: 'Как клиент, я хочу найти квалифицированного мастера классического маникюра для разовой' +
                ' услуги (до 1 000 ₽) рядом с домом, с возможностью онлайн-бронирования.'
          },
          {
            img: require('@/assets/scenarios/appt_renovation_project.png'),
            title: 'Ремонт с гарантией по дизайн-проекту',
            description: 'Как владелец новой квартиры, я хочу нанять проверенную строительную ' +
                'бригаду для капитального ремонта по дизайн-проекту, с гарантиями качества.'
          },
          {
            img: require('@/assets/scenarios/first_client_book_from_master.png'),
            title: 'Первый клиент иn онлайн-бронирование дляm мастера',
            description: 'Как начинающий мастер, я хочу начать привлекать клиентов и настроить онлайн-бронирование.'
          }
        ]
      },
      {
        name: '⚡️  MNZ/ADV/SX',
        issues: { all: 4, completed: 12},
        scenarios: [
          {
            img: require('@/assets/scenarios/sell_board_game_w_delivr.png'),
            title: 'Продажа настольной игры с доставкой',
            description: 'Продажа настольной игры с доставкой от Avito (пользователь с CPx + CPx-промо)'
          },
          {
            img: require('@/assets/scenarios/search_clieaning.png'),
            title: 'Продажа настольной игры с доставкой',
            description: 'Продажа настольной игры с доставкой от Avito (пользователь с CPx + CPx-промо)'
          }
        ]
      },
      {
        name: '🧘🏼‍♀️  Private Users',
        issues: { all: 4, completed: 12},
        scenarios: [
          {
            img: require('@/assets/scenarios/idle_avito_search.png'),
            title: 'Праздный просмотр Avito без цели',
            description: 'Я просто листаю Avito без конкретной цели. Сценарий должен включать:' +
                ' рекомендации, просмотр категорий и поиск — поскольку при праздном использовании' +
                ' пользователь может исследовать платформу разными способами'
          },
          {
            img: require('@/assets/scenarios/register_and_auth.png'),
            title: 'Регистрация и вход',
            description: 'Я — новый пользователь, исследую Avito, чтобы понять, что доступно и как' +
                ' работает платформа: регистрация для новых пользователей и вход для тех, кто уже зарегистрирован'
          },
          {
            img: require('@/assets/scenarios/product_search_and_nav.png'),
            title: 'Поиск товаров и навигация по разделам',
            description: 'Я — новый пользователь, исследую Avito, чтобы понять, что доступно и ' +
                'как работает платформа: тестирование рекомендаций, навигации по категориям и поиска —' +
                ' каждый пользователь может открывать для себя платформу по-своему'
          },
          {
            img: require('@/assets/scenarios/profice_view.png'),
            title: 'Просмотр личного пространства',
            description: 'Переход в разделы «Избранное», «Профиль», «Мои объявления», «Чаты» ' +
                'для проверки обновлений и уверенности, что ничего не пропущено'
          },
          {
            img: require('@/assets/scenarios/progress_and_bonus.png'),
            title: 'Отслеживание прогресса в программах поощрения',
            description: 'Как пользователь, участвующий в мотивационных программах, я хочу отслеживать ' +
                'свой статус (мотивационные/реферальные/партнёрские программы) и выполнять задачи, чтобы получать бонусы.'
          }
        ]
      },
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
  padding: 0 32px;
}

.scenarios-list > div {
  float: left;
  margin-right: 24px;
  margin-top: 24px;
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