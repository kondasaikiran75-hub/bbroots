import { StaticImageData } from "next/image";
import { create } from "zustand";

 interface Product {
  id: number;
  name: string;
  category: string;
  price: number;
  image: StaticImageData;
  description: string;
}
interface ProductApiResponse {
  statusCode: number;
  success: boolean;
  message: string;
  data: Product[];
}

interface ProductState {
  products: Product[];
  loding : boolean;
  error : string | null;
  fetchProducts: () => Promise<void>;
}

export const useProductStore = create<ProductState>()(
    (set) => ({
        products: [],
        loding : false,
        error : null,

        fetchProducts: async () =>{
            set({
                loding : true,
                error : null
            });

            try{
                const response = await fetch("/api/products");
                const data = await response.json();
                set({
                    products : data,
                    loding : false
                });
            }
            catch(error){
                set({
                    error : "Failed to fetch products",
                    loding : false
                });
            }
        }
    })
);