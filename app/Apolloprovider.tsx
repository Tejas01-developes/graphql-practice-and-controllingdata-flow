"use client"
import { ApolloClient, HttpLink, InMemoryCache, split } from "@apollo/client";
import { GraphQLWsLink } from "@apollo/client/link/subscriptions";
import { ApolloProvider } from "@apollo/client/react";
import { getMainDefinition } from "@apollo/client/utilities";
import { createClient } from "graphql-ws";


const httplink=new HttpLink({
    uri:"http://localhost:4000/graphql"
})

const wslink=new GraphQLWsLink(createClient({
    url:"ws://localhost:4000/graphql"
}))

const splitlink=split(
    ({query})=>{
        const defination=getMainDefinition(query)

        return(
            defination.kind === "OperationDefinition" && 
            defination.operation === "subscription"
        )
    },
    wslink,
    httplink
)

const client=new ApolloClient({
    link:splitlink,
    cache:new InMemoryCache()
})


export const Apollowrapper=({children}:{children:React.ReactNode})=>{
return (
    <ApolloProvider client={client}>{children}</ApolloProvider>
)
}