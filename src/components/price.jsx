import { product } from "../data/product";
export default function Price({ className }) {
  return <p className={className}>{product.price}</p>;
}
