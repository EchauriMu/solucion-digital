import React, { useState, useEffect } from "react";
import { NavLink, useParams } from "react-router-dom";
import Icon from "../components/Icon";
import PageTitle from "../components/Typography/PageTitle";
import { HomeIcon } from "../icons";
import { Card, CardBody, Badge, Button } from "@windmill/react-ui";
import { productService } from "../services/api";

const SingleProduct = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [tabView, setTabView] = useState("description");
  
  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const result = await productService.getById(id);
        if (result.success) {
          setProduct(result.data);
        }
      } catch (error) {
        console.error("Error al cargar producto:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  const handleTabView = (viewName) => setTabView(viewName);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen">
        <p className="text-gray-600 dark:text-gray-400">Cargando producto...</p>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="flex justify-center items-center h-screen">
        <p className="text-gray-600 dark:text-gray-400">Producto no encontrado</p>
      </div>
    );
  }

  return (
    <div>
      <PageTitle>Detalles del Producto</PageTitle>

      {/* Breadcum */}
      <div className="flex text-gray-800 dark:text-gray-300">
        <div className="flex items-center text-purple-600">
          <Icon className="w-5 h-5" aria-hidden="true" icon={HomeIcon} />
          <NavLink exact to="/app/dashboard" className="mx-2">
            Panel de Control
          </NavLink>
        </div>
        {">"}
        <NavLink exact to="/app/all-products" className="mx-2 text-purple-600">
          Todos los Productos
        </NavLink>
        {">"}
        <p className="mx-2">{product.title}</p>
      </div>

      {/* Product overview  */}
      <Card className="my-8 shadow-md">
        <CardBody>
          <div className="grid grid-col items-center md:grid-cols-2 lg:grid-cols-2">
            <div>
              <img src={product.image_url} alt={product.title} className="w-full rounded-lg" />
            </div>

            <div className="mx-8 pt-5 md:pt-0">
              <h1 className="text-3xl mb-4 font-semibold text-gray-700 dark:text-gray-200">
                {product.title}
              </h1>

              <Badge
                type={product.stock ? "success" : "danger"}
                className="mb-2"
              >
                <p className="break-normal">
                  {product.stock ? `En Stock` : "Agotado"}
                </p>
              </Badge>

              <p className="mb-2 text-sm text-gray-600 dark:text-gray-400">
                SKU: {product.sku}
              </p>

              <p className="mb-2 text-sm text-gray-600 dark:text-gray-400">
                Marca: {product.brand}
              </p>

              <p className="mb-3 text-sm text-gray-600 dark:text-gray-400">
                Categoría: {product.category}
              </p>

              <h4 className="mt-4 text-purple-600 text-2xl font-semibold">
                ${product.price} {product.currency}
              </h4>
            </div>
          </div>
        </CardBody>
      </Card>

      {/* Product Description */}
      <Card className="my-8 shadow-md">
        <CardBody>
          <div className="flex items-center mb-4">
            <Button
              className="mx-5"
              layout="link"
              onClick={() => handleTabView("description")}
            >
              Descripción
            </Button>
            <Button layout="link" onClick={() => handleTabView("details")}>
              Detalles
            </Button>
          </div>

          <hr className="mx-3 my-2" />

          <div className="mx-3 mt-4">
            {tabView === "description" ? (
              <div className="px-3">
                <p className="text-sm text-gray-800 dark:text-gray-300">
                  {product.description}
                </p>
              </div>
            ) : tabView === "details" ? (
              <div className="px-3">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm font-semibold text-gray-700 dark:text-gray-300">SKU:</p>
                    <p className="text-sm text-gray-600 dark:text-gray-400">{product.sku}</p>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-gray-700 dark:text-gray-300">Marca:</p>
                    <p className="text-sm text-gray-600 dark:text-gray-400">{product.brand}</p>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-gray-700 dark:text-gray-300">Categoría:</p>
                    <p className="text-sm text-gray-600 dark:text-gray-400">{product.category}</p>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-gray-700 dark:text-gray-300">Handle:</p>
                    <p className="text-sm text-gray-600 dark:text-gray-400">{product.handle}</p>
                  </div>
                </div>
              </div>
            ) : null}
          </div>
        </CardBody>
      </Card>
    </div>
  );
};

export default SingleProduct;
