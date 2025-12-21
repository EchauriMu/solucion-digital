import React, { useState, useEffect } from "react";
import PageTitle from "../components/Typography/PageTitle";
import { NavLink } from "react-router-dom";
import { HomeIcon, TrashIcon } from "../icons";
import {
  Button,
  Modal,
  ModalHeader,
  ModalBody,
  ModalFooter,
} from "@windmill/react-ui";
import Icon from "../components/Icon";
<<<<<<< HEAD
import ProductControls from "../components/Products/ProductControls";
import ProductListView from "../components/Products/ProductListView";
import ProductGridView from "../components/Products/ProductGridView";
import ThemedSuspense from "../components/ThemedSuspense";
import { getProducts } from "../api/products"; // Import the API function
=======
import { productService } from "../services/api";
>>>>>>> e70a61756a9f4dad045d20d2df1bd0a828184dcb

const ProductsAll = () => {
  const [view, setView] = useState("grid");
  const [page, setPage] = useState(1);
  const [data, setData] = useState([]);
<<<<<<< HEAD
  const [totalResults, setTotalResults] = useState(0);
  const [resultsPerPage, setResultsPerPage] = useState(10);
  const [loading, setLoading] = useState(true);
=======
  const [loading, setLoading] = useState(false);
  const [resultsPerPage, setResultsPerPage] = useState(12);
  const [totalResults, setTotalResults] = useState(0);
  const [totalPages, setTotalPages] = useState(0);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const [categories, setCategories] = useState([]);
  const [sortBy, setSortBy] = useState("createdAt");
  const [order, setOrder] = useState("desc");

>>>>>>> e70a61756a9f4dad045d20d2df1bd0a828184dcb
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedDeleteProduct, setSelectedDeleteProduct] = useState(null);

  useEffect(() => {
<<<<<<< HEAD
    let isMounted = true;
    const fetchProducts = async () => {
      if (isMounted) setLoading(true);
      try {
        const response = await getProducts(page, resultsPerPage);
        if (isMounted) {
          setData(response.products || []);
          setTotalResults(response.total || 0);
        }
      } catch (error) {
        console.error("Error fetching products:", error);
      }
      if (isMounted) setLoading(false);
    };

    fetchProducts();

    return () => {
      isMounted = false;
    };
  }, [page, resultsPerPage]);
=======
    const fetchProducts = async () => {
      setLoading(true);
      try {
        const params = {
          page,
          limit: resultsPerPage,
          sort: sortBy,
          order,
        };

        if (search) params.search = search;
        if (category) params.category = category;

        const result = await productService.getAll(params);

        if (result.success) {
          setData(result.data.products);
          setTotalResults(result.data.pagination.totalItems);
          setTotalPages(result.data.pagination.totalPages);
        }
      } catch (error) {
        console.error("Error al cargar productos:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, [page, resultsPerPage, search, category, sortBy, order]);
>>>>>>> e70a61756a9f4dad045d20d2df1bd0a828184dcb

  function onPageChange(p) {
    setPage(p);
  }

<<<<<<< HEAD
  async function openModal(productId) {
    let product = data.find((p) => p._id === productId);
=======
  function openModal(product) {
>>>>>>> e70a61756a9f4dad045d20d2df1bd0a828184dcb
    setSelectedDeleteProduct(product);
    setIsModalOpen(true);
  }

  function closeModal() {
    setIsModalOpen(false);
  }

  const handleChangeView = () => {
    setView(view === "list" ? "grid" : "list");
<<<<<<< HEAD
=======
  };

  const handleSortChange = (e) => {
    const value = e.target.value;
    if (value === "Ascendente") {
      setOrder("asc");
    } else if (value === "Descendente") {
      setOrder("desc");
    }
>>>>>>> e70a61756a9f4dad045d20d2df1bd0a828184dcb
  };

  const handleCategoryChange = (e) => {
    const value = e.target.value;
    setCategory(value === "Todas" ? "" : value);
    setPage(1);
  };

  return (
    <div>
      <PageTitle>Todos los Productos</PageTitle>

      <div className="flex text-gray-800 dark:text-gray-300">
        <div className="flex items-center text-purple-600">
          <Icon className="w-5 h-5" aria-hidden="true" icon={HomeIcon} />
          <NavLink exact to="/app/dashboard" className="mx-2">
<<<<<<< HEAD
            Tablero
=======
            Panel de Control
>>>>>>> e70a61756a9f4dad045d20d2df1bd0a828184dcb
          </NavLink>
        </div>
        {">"}
        <p className="mx-2">Todos los Productos</p>
      </div>

<<<<<<< HEAD
      <ProductControls
        page={page}
        dataLength={data.length}
        totalResults={totalResults}
        resultsPerPage={resultsPerPage}
        setResultsPerPage={setResultsPerPage}
        view={view}
        handleChangeView={handleChangeView}
      />

=======
      {/* Sort */}
      <Card className="mt-5 mb-5 shadow-md">
        <CardBody>
          <div className="flex items-center justify-between">
            <div className="flex items-center">
              <p className="text-sm text-gray-600 dark:text-gray-400">
                {loading ? "Cargando..." : `${totalResults} Productos`}
              </p>

              <Label className="mx-3">
                <Select className="py-3" onChange={handleSortChange}>
                  <option>Ordenar por</option>
                  <option>Ascendente</option>
                  <option>Descendente</option>
                </Select>
              </Label>

              <Label className="mx-3">
                <Select className="py-3" onChange={handleCategoryChange}>
                  <option>Todas</option>
                  {categories.map((cat) => (
                    <option key={cat}>{cat}</option>
                  ))}
                </Select>
              </Label>

              <Label className="mr-8">
                <div className="relative text-gray-500 focus-within:text-purple-600 dark:focus-within:text-purple-400">
                  <input
                    className="py-3 pr-5 text-sm text-black dark:text-gray-300 dark:border-gray-600 dark:bg-gray-700 focus:border-purple-400 focus:outline-none focus:shadow-outline-purple dark:focus:shadow-outline-gray form-input"
                    placeholder="Buscar productos"
                    value={search}
                    onChange={(e) => {
                      setSearch(e.target.value);
                      setPage(1);
                    }}
                  />
                </div>
              </Label>

              <Label className="mr-8">
                <div className="relative text-gray-500 focus-within:text-purple-600 dark:focus-within:text-purple-400">
                  <input
                    className="py-3 pr-5 text-sm text-black dark:text-gray-300 dark:border-gray-600 dark:bg-gray-700 focus:border-purple-400 focus:outline-none focus:shadow-outline-purple dark:focus:shadow-outline-gray form-input"
                    placeholder="Resultados"
                    type="number"
                    value={resultsPerPage}
                    onChange={(e) => {
                      setResultsPerPage(e.target.value);
                      setPage(1);
                    }}
                  />
                  <div className="absolute inset-y-0 right-0 flex items-center mr-3 pointer-events-none">
                    por página
                  </div>
                </div>
              </Label>
            </div>
            <div className="">
              <Button
                icon={view === "list" ? ListViewIcon : GridViewIcon}
                className="p-2"
                aria-label="Edit"
                onClick={handleChangeView}
              />
            </div>
          </div>
        </CardBody>
      </Card>

      {/* Delete product model */}
>>>>>>> e70a61756a9f4dad045d20d2df1bd0a828184dcb
      <Modal isOpen={isModalOpen} onClose={closeModal}>
        <ModalHeader className="flex items-center">
          <Icon icon={TrashIcon} className="w-6 h-6 mr-3" />
          Eliminar Producto
<<<<<<< HEAD
=======
          {/* </div> */}
>>>>>>> e70a61756a9f4dad045d20d2df1bd0a828184dcb
        </ModalHeader>
        <ModalBody>
          Asegúrate de que quieres eliminar el producto{" "}
          {selectedDeleteProduct && `"${selectedDeleteProduct.title}"`}
        </ModalBody>
        <ModalFooter>
          <div className="hidden sm:block">
            <Button layout="outline" onClick={closeModal}>
              Cancelar
            </Button>
          </div>
          <div className="hidden sm:block">
            <Button>Eliminar</Button>
          </div>
          <div className="block w-full sm:hidden">
            <Button block size="large" layout="outline" onClick={closeModal}>
              Cancelar
            </Button>
          </div>
          <div className="block w-full sm:hidden">
            <Button block size="large">
              Eliminar
            </Button>
          </div>
        </ModalFooter>
      </Modal>

<<<<<<< HEAD
      {loading ? (
        <ThemedSuspense />
      ) : view === "list" ? (
        <ProductListView
          data={data}
          totalResults={totalResults}
          resultsPerPage={resultsPerPage}
          onPageChange={onPageChange}
          openModal={openModal}
        />
      ) : (
        <ProductGridView
          data={data}
          totalResults={totalResults}
          resultsPerPage={resultsPerPage}
          onPageChange={onPageChange}
          openModal={openModal}
        />
=======
      {/* Loading State */}
      {loading && (
        <div className="flex justify-center items-center py-20">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600"></div>
        </div>
      )}

      {!loading && data.length === 0 && (
        <div className="flex flex-col justify-center items-center py-20">
          <svg
            className="w-24 h-24 text-gray-400 mb-4"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4"
            />
          </svg>
          <p className="text-xl font-semibold text-gray-700 dark:text-gray-300 mb-2">
            No se encontraron productos
          </p>
          <p className="text-sm text-gray-500 dark:text-gray-400">
            {search || category ? "Intenta con otros filtros de búsqueda" : "No hay productos disponibles"}
          </p>
        </div>
      )}

      {/* Product Views */}
      {!loading && data.length > 0 && (
        view === "list" ? (
          <>
            <TableContainer className="mb-8">
              <Table>
                <TableHeader>
                  <tr>
                    <TableCell>Nombre</TableCell>
                  <TableCell>Stock</TableCell>
                  <TableCell>Calificación</TableCell>
                  <TableCell>Cantidad</TableCell>
                  <TableCell>Precio</TableCell>
                  <TableCell>Acción</TableCell>
                </tr>
              </TableHeader>
              <TableBody>
                {data.map((product) => (
                  <TableRow key={product._id}>
                    <TableCell>
                      <div className="flex items-center text-sm">
                        <Avatar
                          className="hidden mr-4 md:block"
                          src={product.image_url}
                          alt="Product image"
                        />
                        <div>
                          <p className="font-semibold">{product.title}</p>
                          <p className="text-xs text-gray-600 dark:text-gray-400">
                            {product.sku}
                          </p>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge type={product.stock ? "success" : "danger"}>
                        {product.stock ? "En Stock" : "Agotado"}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-sm">
                      {product.brand}
                    </TableCell>
                    <TableCell className="text-sm">{product.category}</TableCell>
                    <TableCell className="text-sm">${product.price} {product.currency}</TableCell>
                    <TableCell>
                      <div className="flex">
                        <Link to={`/app/product/${product._id}`}>
                          <Button
                            icon={EyeIcon}
                            className="mr-3"
                            aria-label="Preview"
                          />
                        </Link>
                        <Button
                          icon={EditIcon}
                          className="mr-3"
                          layout="outline"
                          aria-label="Edit"
                        />
                        <Button
                          icon={TrashIcon}
                          layout="outline"
                          onClick={() => openModal(product)}
                          aria-label="Delete"
                        />
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
            {totalResults > 0 && (
              <TableFooter>
                <Pagination
                  totalResults={totalResults}
                  resultsPerPage={resultsPerPage}
                  label="Navegación de tabla"
                  onChange={onPageChange}
                />
              </TableFooter>
            )}
          </TableContainer>
        </>
      ) : (
        <>
          {/* Car list */}
          <div className="grid gap-4 grid-cols-2 md:grid-cols-3 lg:grid-cols-4 mb-8">
            {data.map((product) => (
              <div className="" key={product._id}>
                <Card>
                  <img
                    className="object-cover w-full h-48"
                    src={product.image_url}
                    alt="product"
                  />
                  <CardBody>
                    <div className="mb-3 flex items-center justify-between">
                      <p className="font-semibold truncate text-gray-600 dark:text-gray-300">
                        {product.title}
                      </p>
                      <Badge
                        type={product.stock ? "success" : "danger"}
                        className="whitespace-nowrap"
                      >
                        <p className="break-normal">
                          {product.stock ? `En Stock` : "Agotado"}
                        </p>
                      </Badge>
                    </div>

                    <p className="mb-2 text-purple-500 font-bold text-lg">
                      ${product.price} {product.currency}
                    </p>

                    <p className="mb-2 text-xs text-gray-500 dark:text-gray-400">
                      SKU: {product.sku}
                    </p>

                    <p className="mb-4 text-xs text-gray-500 dark:text-gray-400">
                      {product.brand} - {product.category}
                    </p>

                    <p className="mb-8 text-sm text-gray-600 dark:text-gray-400 line-clamp-2">
                      {product.description}
                    </p>

                    <div className="flex items-center justify-between">
                      <div>
                        <Link to={`/app/product/${product._id}`}>
                          <Button
                            icon={EyeIcon}
                            className="mr-3"
                            aria-label="Preview"
                            size="small"
                          />
                        </Link>
                      </div>
                      <div>
                        <Button
                          icon={EditIcon}
                          className="mr-3"
                          layout="outline"
                          aria-label="Edit"
                          size="small"
                        />
                        <Button
                          icon={TrashIcon}
                          layout="outline"
                          aria-label="Delete"
                          onClick={() => openModal(product)}
                          size="small"
                        />
                      </div>
                    </div>
                  </CardBody>
                </Card>
              </div>
            ))}
          </div>

          {totalResults > 0 && (
            <Pagination
              totalResults={totalResults}
              resultsPerPage={resultsPerPage}
              label="Navegación de tabla"
              onChange={onPageChange}
            />
          )}
        </>
        )
>>>>>>> e70a61756a9f4dad045d20d2df1bd0a828184dcb
      )}
    </div>
  );
};

export default ProductsAll;
