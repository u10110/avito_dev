import { createApp } from 'vue'

import 'vuetify/styles'
import { createVuetify } from 'vuetify'
import * as components from 'vuetify/components'
import * as directives from 'vuetify/directives'
import { provideApolloClient } from "@vue/apollo-composable";
import { ApolloClient, createHttpLink, InMemoryCache} from '@apollo/client/core'

const httpLink = createHttpLink({
    uri: 'http://localhost:3020/graphql',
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
createApp(App).use(vuetify).mount('#app')
