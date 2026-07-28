
export const resolvers = {
    Query: {
        async products() {
            const response = await fetch("https://dummyjson.com/products");

            if (!response.ok) {
                throw new Error("Failed to fetch products");

                
            }

            const data = await response.json();
            return data.products;
        }
    },
    Mutation: {
        async addProduct(_: any, args: any) {
            console.log("ARGS:", args);

            const response = await fetch("https://dummyjson.com/products/add", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    id: Math.floor(Math.random() * 10000),
                    ...args.product
                }),
            });

            const data = await response.json();

            console.log("RESPONSE:", data);

            return data;
        }
    }

}                  