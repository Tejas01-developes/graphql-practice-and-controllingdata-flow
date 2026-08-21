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

export const toggledetails=gql`
mutation togglefields($msgid:String!,$field:String!){
    togglefields(msgid:$msgid,field:$field){
    msgid
    name,
    message
}
}
`