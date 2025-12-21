import React, { useState, useEffect } from 'react';
import { NavLink, useParams } from 'react-router-dom';
import Icon from '../components/Icon';
import PageTitle from '../components/Typography/PageTitle';
import ThemedSuspense from '../components/ThemedSuspense';
import { HomeIcon } from '../icons';
import { getProductById } from '../api/products';
import { Card, CardBody, Badge } from '@windmill/react-ui';

const SingleProduct = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);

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
  }

  return (
    <div>
      <PageTitle>Detalles del Producto</PageTitle>

      {/* Breadcrumbs */}
      <div className="flex text-gray-800 dark:text-gray-400">
        <div className="flex items-center text-purple-600 dark:text-purple-400">
          <Icon className="w-5 h-5" aria-hidden="true" icon={HomeIcon} />
          <NavLink exact to="/app/dashboard" className="mx-2">
            Tablero
          </NavLink>
        </div>
        {'>'}
        <NavLink exact to="/app/all-products" className="mx-2 text-purple-600 dark:text-purple-400">
          Todos los Productos
        </NavLink>
        {'>'}
        <p className="mx-2 text-gray-500">{product.title}</p>
      </div>

      {/* Product Details */}
      <Card className="my-8 shadow-md dark:bg-gray-800">
        <CardBody>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Image Column */}
            <div>
              <img
                src={product.image_url}
                alt={product.title}
                className="w-full h-auto object-cover rounded-lg border border-gray-200 dark:border-gray-700"
              />
            </div>

            {/* Details Column */}
            <div className="flex flex-col justify-start">
              <h1 className="text-4xl mb-2 font-bold text-gray-800 dark:text-gray-100">
                {product.title}
              </h1>
              
              <p className="text-md text-gray-500 dark:text-gray-500 mb-4">
                SKU: {product.sku}
              </p>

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
            </div>
          </div>
        </CardBody>
      </Card>
    </div>
  );
};

export default SingleProduct;
