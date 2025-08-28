import { product } from "../data/product";
export default function Description({ className }) {
  return <p className={className}>{product.description}</p>;
}
