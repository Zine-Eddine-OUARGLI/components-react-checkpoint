import { product } from "../data/product";
export default function Image({ className }) {
  return <img className={className} src={product.image} alt={product.name} />;
}
