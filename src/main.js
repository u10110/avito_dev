import { createApp } from 'vue'

import 'vuetify/styles'
import { createVuetify } from 'vuetify'
import * as components from 'vuetify/components'
import * as directives from 'vuetify/directives'
import { provideApolloClient } from "@vue/apollo-composable";
import { ApolloClient, createHttpLink, InMemoryCache} from '@apollo/client/core'
import i18n from './i18n';

const httpLink = createHttpLink({
    uri: '/graphql',
})
// Cache implementation
const cache = new InMemoryCache()

// Create the apollo client
const apolloClient = new ApolloClient({
    link: httpLink,
    cache,
})
import App from './App.vue'


const vuetify = createVuetify({
    theme: {
        defaultTheme: 'dark'
    },
    components,
    directives,
})
provideApolloClient(apolloClient);
createApp(App).use(vuetify).use(i18n).mount('#app')
