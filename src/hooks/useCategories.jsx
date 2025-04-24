import axios from 'axios'
import React from 'react'
import { useQuery } from 'react-query'

export default function useCategories() {
    async function getCategories() {
        return axios.get('https://ecommerce.routemisr.com/api/v1/categories')
    }
    const { data: cat, isLoading: Catloading } = useQuery({
        queryKey: "allCat",
        queryFn: getCategories
    })
    return{cat,Catloading}
}
