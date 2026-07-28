"use client"

import { GET_PRODUCTS } from '@/graphql/queries'
import { GetProductsResponse } from '@/utils/types'
import { useQuery } from '@apollo/client/react'
import ProductCard from './productCard'
import Link from 'next/link'

const Products = () => {

    const { data, loading, error } = useQuery<GetProductsResponse>(GET_PRODUCTS);


    if (loading) {
        return <h1>Loading...</h1>
    }


    if (error) {
        return <h1>Error: {error.message}</h1>
    }
    
    const add = () => {

    }



    return (
        <div className="p-8">

            <h1 className="text-3xl font-bold mb-6">
                All Products
            </h1>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {data?.products.map((p) => (
                    <Link href={`/products/${p.id}`}>
                    <ProductCard
                        key={p.id}
                        data={p}
                    />
                    </Link>
                ))}
            </div>

            <div className='mt-10'>
                <Link href="/products/add"><button>Add Product</button></Link>
            </div>

        </div>
    )
}

export default Products