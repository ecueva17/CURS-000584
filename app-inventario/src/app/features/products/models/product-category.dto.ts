import { ProductDto } from "./product.dto";

export interface ProductCategoryDto extends ProductDto{
  categoryName: string;
}
