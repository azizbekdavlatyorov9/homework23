import { Injectable, NotFoundException } from "@nestjs/common";

@Injectable()
export class ProductService {
  private products: any = [
    {
      id: 1,
      title: "Product 1",
    },
    {
      id: 2,
      title: "Product 2",
    },
  ];
  getAllProducts() {
    return this.products;
  }
  addProduct(data: any) {
    this.products.push(data);
    return "Added new product";
  }
  getOneProduct(id: number) {
    const foundedProduct = this.products.find((item) => item.id === +id);
    if (!foundedProduct) throw new NotFoundException("Product not found");
    return foundedProduct;
  }
  updateProduct(id: number, data: any) {
    const foundedProduct = this.products.find((item) => item.id === +id);
    if (!foundedProduct) throw new NotFoundException("Product not found");
    
    const foundedIndex = this.products.findIndex((item) => item.id === +id)

    this.products[foundedIndex] = data
    return this.products[foundedIndex]
  }
}
