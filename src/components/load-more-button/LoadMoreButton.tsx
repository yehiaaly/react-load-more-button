import { useCallback, useEffect, useState } from "react";
import type { ProductResponse, Product } from "./dataInterface";
import { Button } from "@/components/ui/button";
import { AspectRatio } from "@/components/ui/aspect-ratio";
import { Item, ItemTitle } from "@/components/ui/item";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Spinner } from "../ui/spinner";

const LoadMoreButton = () => {
  const [loading, setLoading] = useState(false);
  const [products, setProducts] = useState<Product[]>([]);
  const [count, setCount] = useState(0);

  const fetchProducts = useCallback(async () => {
    try {
      setLoading(true);
      const res = await fetch(
        `https://dummyjson.com/products?limit=10&skip=${count * 10}`,
      );
      const result: ProductResponse = await res.json();

      if (result?.products?.length) {
        setProducts((prev) => {
          const newItems = result.products.filter(
            (product) =>
              !prev.some((oldProduct) => oldProduct.id === product.id),
          );
          return [...prev, ...newItems];
        });
      }
    } catch (error) {
      console.error("Fetch failed:", error);
    } finally {
      setLoading(false);
    }
  }, [count]);

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  const toTitleCase = (text: string): string => {
    if (!text) return "";

    return text
      .toLowerCase()
      .split(" ")
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join(" ");
  };

  return (
    <div>
      <h1 className="mt-6 p-6 text-center text-4xl font-semibold">
        Browse Your Favorite Products
      </h1>
      {loading ? (
        <Item className="m-auto flex w-3/4 items-center justify-center">
          <Spinner />
          <ItemTitle>Loading</ItemTitle>
        </Item>
      ) : null}
      <div className="grid w-full grid-cols-2 gap-8 overflow-hidden p-10 lg:grid-cols-4">
        {products?.length
          ? products.map((product) => (
              <Card key={product.id} className="h-full">
                <CardHeader>
                  <AspectRatio
                    ratio={4 / 3}
                    className="m-6 flex items-center justify-center"
                  >
                    <img src={product.thumbnail} alt={product.description} />
                  </AspectRatio>
                </CardHeader>
                <CardContent className="mt-6 flex-1">
                  <CardTitle>{product.title}</CardTitle>
                  <CardDescription className="mt-2 line-clamp-2">
                    {product.description}
                  </CardDescription>
                  <Badge className="mt-2" variant="outline">
                    {toTitleCase(product.category)}
                  </Badge>
                </CardContent>
                <CardFooter className="flex w-full items-baseline-last justify-between">
                  <p className="text-md font-semibold md:text-lg">
                    ${product.price}
                  </p>
                  <Button className="px-6 py-4 hover:shadow-xl md:px-8">
                    Buy
                  </Button>
                </CardFooter>
              </Card>
            ))
          : null}
      </div>
      {products?.length > 0 && (
        <Item className="mb-10 flex items-center justify-center">
          <Button
            disabled={loading || products.length >= 100}
            onClick={() => setCount(count + 1)}
          >
            {loading ? "Loading" : "Load More Products"}
          </Button>
        </Item>
      )}
    </div>
  );
};

export default LoadMoreButton;
