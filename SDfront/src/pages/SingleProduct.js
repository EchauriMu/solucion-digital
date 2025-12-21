<<<<<<< HEAD
import React, { useState, useEffect } from 'react';
import { NavLink, useParams } from 'react-router-dom';
import Icon from '../components/Icon';
import PageTitle from '../components/Typography/PageTitle';
import ThemedSuspense from '../components/ThemedSuspense';
import { HomeIcon } from '../icons';
import { getProductById } from '../api/products';
import { Card, CardBody, Badge } from '@windmill/react-ui';
=======
import React, { useState, useEffect } from "react";
import { NavLink, useParams } from "react-router-dom";
import Icon from "../components/Icon";
import PageTitle from "../components/Typography/PageTitle";
import { HomeIcon } from "../icons";
import { Card, CardBody, Badge, Button } from "@windmill/react-ui";
import { productService } from "../services/api";
>>>>>>> e70a61756a9f4dad045d20d2df1bd0a828184dcb

const SingleProduct = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
<<<<<<< HEAD

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        setLoading(true);
        const data = await getProductById(id);
        setProduct(data);
      } catch (error) {
        console.error('Failed to fetch product', error);
      } finally {
        setLoading(false);
      }
    };
    fetchProduct();
  }, [id]);

  if (loading) {
    return <ThemedSuspense />;
  }

  if (!product) {
    return <PageTitle>Producto no encontrado.</PageTitle>;
=======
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
>>>>>>> e70a61756a9f4dad045d20d2df1bd0a828184dcb
  }

  return (
    <div>
      <PageTitle>Detalles del Producto</PageTitle>

      {/* Breadcrumbs */}
      <div className="flex text-gray-800 dark:text-gray-400">
        <div className="flex items-center text-purple-600 dark:text-purple-400">
          <Icon className="w-5 h-5" aria-hidden="true" icon={HomeIcon} />
          <NavLink exact to="/app/dashboard" className="mx-2">
<<<<<<< HEAD
            Tablero
          </NavLink>
        </div>
        {'>'}
        <NavLink exact to="/app/all-products" className="mx-2 text-purple-600 dark:text-purple-400">
          Todos los Productos
        </NavLink>
        {'>'}
        <p className="mx-2 text-gray-500">{product.title}</p>
=======
            Panel de Control
          </NavLink>
        </div>
        {">"}
        <NavLink exact to="/app/all-products" className="mx-2 text-purple-600">
          Todos los Productos
        </NavLink>
        {">"}
        <p className="mx-2">{product.title}</p>
>>>>>>> e70a61756a9f4dad045d20d2df1bd0a828184dcb
      </div>

      {/* Product Details */}
      <Card className="my-8 shadow-md dark:bg-gray-800">
        <CardBody>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Image Column */}
            <div>
<<<<<<< HEAD
              <img
                src={product.image_url}
                alt={product.title}
                className="w-full h-auto object-cover rounded-lg border border-gray-200 dark:border-gray-700"
              />
            </div>

            {/* Details Column */}
            <div className="flex flex-col justify-start">
              <h1 className="text-4xl mb-2 font-bold text-gray-800 dark:text-gray-100">
=======
              <img src={product.image_url} alt={product.title} className="w-full rounded-lg" />
            </div>

            <div className="mx-8 pt-5 md:pt-0">
              <h1 className="text-3xl mb-4 font-semibold text-gray-700 dark:text-gray-200">
>>>>>>> e70a61756a9f4dad045d20d2df1bd0a828184dcb
                {product.title}
              </h1>
              
              <p className="text-md text-gray-500 dark:text-gray-500 mb-4">
                SKU: {product.sku}
              </p>

<<<<<<< HEAD
              <div className="flex items-center mb-4">
                <Badge type={product.stock > 0 ? 'success' : 'danger'}>
                  {product.stock > 0 ? `En Stock (${product.stock})` : 'Agotado'}
                </Badge>
              </div>

              <div className="mb-3 text-sm">
                <span className="text-gray-500 dark:text-gray-400">Marca: </span>
                <span className="font-semibold text-gray-700 dark:text-gray-200">{product.brand}</span>
              </div>
              <div className="mb-5 text-sm">
                 <span className="text-gray-500 dark:text-gray-400">Categoría: </span>
                 <span className="font-semibold text-gray-700 dark:text-gray-200">{product.category}</span>
              </div>

              <p className="mb-6 text-gray-700 dark:text-gray-400 leading-relaxed">
                {product.description}
              </p>

              <div className="mt-auto pt-4 border-t border-gray-200 dark:border-gray-700">
                <p className="text-purple-600 dark:text-purple-400 text-3xl font-bold">
                  ${product.price} <span className="text-lg">{product.currency}</span>
                </p>
              </div>
=======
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
>>>>>>> e70a61756a9f4dad045d20d2df1bd0a828184dcb
            </div>
          </div>
        </CardBody>
      </Card>
<<<<<<< HEAD
=======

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
>>>>>>> e70a61756a9f4dad045d20d2df1bd0a828184dcb
    </div>
  );
};

export default SingleProduct;
