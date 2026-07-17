import { identity } from 'rxjs';
import { ProductService } from './product.service';
import { Body, Controller, Get, HttpCode, Param, Post } from "@nestjs/common";

@Controller("product")
export class ProductController {
  constructor(private ProductService: ProductService) {}
  @HttpCode(200)
  @Get("get_all_products")
  getAllProducts() {
    return this.ProductService.getAllProducts();
  }

  @HttpCode(201)
  @Post("add_product")
  addProduct(@Body() data:any) {
    return this.ProductService.addProduct(data);
  }
  
  @HttpCode(200)
  @Get(":id")
  getOneProduct(@Param("id") id: number) {
    return this.ProductService.getOneProduct(id);
  }

  @HttpCode()
  
}
