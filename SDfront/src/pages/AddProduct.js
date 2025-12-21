import React from "react";
import { NavLink } from "react-router-dom";
import Icon from "../components/Icon";
import PageTitle from "../components/Typography/PageTitle";
import { HomeIcon, AddIcon, PublishIcon, StoreIcon } from "../icons";
import {
  Card,
  CardBody,
  Label,
  Input,
  Textarea,
  Button,
  Select,
} from "@windmill/react-ui";

const FormTitle = ({ children }) => {
  return (
    <h2 className="mb-3 text-sm font-semibold text-gray-600 dark:text-gray-300">
      {children}
    </h2>
  );
};

const AddProduct = () => {
  return (
    <div>
      <PageTitle>Agregar Nuevo Producto</PageTitle>

      {/* Breadcum */}
      <div className="flex text-gray-800 dark:text-gray-300">
        <div className="flex items-center text-purple-600">
          <Icon className="w-5 h-5" aria-hidden="true" icon={HomeIcon} />
          <NavLink exact to="/app/dashboard" className="mx-2">
            Dashboard
          </NavLink>
        </div>
        {">"}
        <p className="mx-2">Agregar nuevo Producto</p>
      </div>

      <div className="w-full mt-8 grid gap-4 grid-col md:grid-cols-3 ">
        <Card className="row-span-2 md:col-span-2">
          <CardBody>
            <FormTitle>Imagen del Producto</FormTitle>
            <input
              type="file"
              className="mb-4 text-gray-800 dark:text-gray-300"
            />

            <FormTitle>Nombre del Producto</FormTitle>
            <Label>
              <Input className="mb-4" placeholder="Escribe el nombre del producto aquí" />
            </Label>

            <FormTitle>Precio del Producto</FormTitle>
            <Label>
              <Input className="mb-4" placeholder="Ingresa el precio del producto aquí" />
            </Label>

            <FormTitle>Descripción Corta</FormTitle>
            <Label>
              <Textarea
                className="mb-4"
                rows="3"
                placeholder="Ingresa la descripción corta del producto aquí"
              />
            </Label>

            <FormTitle>Cantidad en Stock</FormTitle>
            <Label>
              <Input
                className="mb-4"
                placeholder="Ingresa la cantidad de stock del producto"
              />
            </Label>

            <FormTitle>Descripción Completa</FormTitle>
            <Label>
              <Textarea
                className="mb-4"
                rows="5"
                placeholder="Ingresa la descripción completa del producto aquí"
              />
            </Label>

            <div className="w-full">
              <Button size="large" iconLeft={AddIcon}>
                Agregar Producto
              </Button>
            </div>
          </CardBody>
        </Card>

        <Card className="h-48">
          <CardBody>
            <div className="flex mb-8">
              <Button layout="primary" className="mr-3" iconLeft={PublishIcon}>
                Publicar
              </Button>
              <Button layout="link" iconLeft={StoreIcon}>
                Guardar como Borrador
              </Button>
            </div>
            <Label className="mt-4">
              <FormTitle>Seleccionar Categoría de Producto</FormTitle>
              <Select className="mt-1">
                <option>Electrónica</option>
                <option>Moda</option>
                <option>Cosméticos</option>
                <option>Alimentos y Comidas</option>
              </Select>
            </Label>
          </CardBody>
        </Card>
      </div>
    </div>
  );
};

export default AddProduct;
