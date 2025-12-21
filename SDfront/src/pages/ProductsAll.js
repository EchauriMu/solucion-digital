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
import ProductControls from "../components/Products/ProductControls";
import ProductListView from "../components/Products/ProductListView";
import ProductGridView from "../components/Products/ProductGridView";
import ThemedSuspense from "../components/ThemedSuspense";
import { getProducts } from "../api/products"; // Import the API function

const ProductsAll = () => {
  const [view, setView] = useState("grid");
  const [page, setPage] = useState(1);
  const [data, setData] = useState([]);
  const [totalResults, setTotalResults] = useState(0);
  const [resultsPerPage, setResultsPerPage] = useState(10);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedDeleteProduct, setSelectedDeleteProduct] = useState(null);

  useEffect(() => {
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

  function onPageChange(p) {
    setPage(p);
  }

  async function openModal(productId) {
    let product = data.find((p) => p._id === productId);
    setSelectedDeleteProduct(product);
    setIsModalOpen(true);
  }

  function closeModal() {
    setIsModalOpen(false);
  }

  const handleChangeView = () => {
    setView(view === "list" ? "grid" : "list");
  };

  return (
    <div>
      <PageTitle>Todos los Productos</PageTitle>

      <div className="flex text-gray-800 dark:text-gray-300">
        <div className="flex items-center text-purple-600">
          <Icon className="w-5 h-5" aria-hidden="true" icon={HomeIcon} />
          <NavLink exact to="/app/dashboard" className="mx-2">
            Tablero
          </NavLink>
        </div>
        {">"}
        <p className="mx-2">Todos los Productos</p>
      </div>

      <ProductControls
        page={page}
        dataLength={data.length}
        totalResults={totalResults}
        resultsPerPage={resultsPerPage}
        setResultsPerPage={setResultsPerPage}
        view={view}
        handleChangeView={handleChangeView}
      />

      <Modal isOpen={isModalOpen} onClose={closeModal}>
        <ModalHeader className="flex items-center">
          <Icon icon={TrashIcon} className="w-6 h-6 mr-3" />
          Eliminar Producto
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
      )}
    </div>
  );
};

export default ProductsAll;
