import { gql } from "@apollo/client";

export const adddetails=gql`
mutation set($msg:String!,$name:String!){
    adddetails(msg:$msg,name:$name){
        msg
        name
    }
}
`

export const getdetails=gql`
query get{
    getdetails{
        name
        message
        msgid
    }
}
`