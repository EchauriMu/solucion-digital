import React, { useState, useEffect } from "react";
import {
  TableBody,
  TableContainer,
  Table,
  TableHeader,
  TableCell,
  TableRow,
  TableFooter,
  Avatar,
  Badge,
  Pagination,
} from "@windmill/react-ui";
import { getOrders } from "../api/orders";
import LoadingSpinner from "./AccessibleNavigationAnnouncer";

const OrdersTable = ({ resultsPerPage, filter }) => {
  const [page, setPage] = useState(1);
  const [data, setData] = useState([]);
  const [totalResults, setTotalResults] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  function onPageChange(p) {
    setPage(p);
  }

  useEffect(() => {
    setLoading(true);
    setError(null);
    getOrders(page, resultsPerPage, filter)
      .then((response) => {
        setData(response.orders);
        setTotalResults(response.total);
        setLoading(false);
      })
      .catch((err) => {
        setError(err);
        setLoading(false);
      });
  }, [page, resultsPerPage, filter]);

  if (loading) {
    return <LoadingSpinner />;
  }

  if (error) {
    return <p>Error: {error.message}</p>;
  }

  return (
    <div>
      {/* Table */}
      <TableContainer className="mb-8">
        <Table>
          <TableHeader>
            <tr>
              <TableCell>Cliente</TableCell>
              <TableCell>ID de Orden</TableCell>
              <TableCell>Monto</TableCell>
              <TableCell>Estado</TableCell>
              <TableCell>Fecha</TableCell>
            </tr>
          </TableHeader>
          <TableBody>
            {data.map((order, i) => (
              <TableRow key={i}>
                <TableCell>
                  <div className="flex items-center text-sm">
                    {/* <Avatar
                      className="hidden mr-3 md:block"
                      src={order.client.avatar}
                      alt="User image"
                    /> */}
                    <div>
                      <p className="font-semibold">{order.client.name}</p>
                    </div>
                  </div>
                </TableCell>
                <TableCell>
                  <span className="text-sm">{order._id}</span>
                </TableCell>
                <TableCell>
                  <span className="text-sm">$ {order.totalPrice}</span>
                </TableCell>
                <TableCell>
                  <Badge
                    type={
                      order.status === "Pending"
                        ? "danger"
                        : order.status === "Paid"
                        ? "success"
                        : order.status === "Delivered"
                        ? "warning"
                        : "neutral"
                    }
                  >
                    {order.status}
                  </Badge>
                </TableCell>
                <TableCell>
                  <span className="text-sm">
                    {new Date(order.createdAt).toLocaleDateString()}
                  </span>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
        <TableFooter>
          <Pagination
            totalResults={totalResults}
            resultsPerPage={resultsPerPage}
            label="Navegación de tabla"
            onChange={onPageChange}
          />
        </TableFooter>
      </TableContainer>
    </div>
  );
};

export default OrdersTable;
