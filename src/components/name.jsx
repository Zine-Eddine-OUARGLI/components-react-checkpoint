import { product } from "../data/product";
export default function Name({ className }) {
  return <h1 className={className}>{product.name}</h1>;
}
