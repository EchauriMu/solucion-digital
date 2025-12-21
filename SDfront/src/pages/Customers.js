import React from "react";
import PageTitle from "../components/Typography/PageTitle";
import ChartCard from "../components/Chart/ChartCard";
import { Line, Bar } from "react-chartjs-2";
import ChartLegend from "../components/Chart/ChartLegend";
import {
  lineOptions,
  lineLegends,
  realTimeUsersBarLegends,
  realTimeUsersBarOptions,
} from "../utils/demo/chartsData";
import UsersTable from "../components/UsersTable";

const Customers = () => {
  return (
    <div>
      <PageTitle>Administrar Clientes</PageTitle>

      <div className="grid gap-6 mb-8 md:grid-cols-2">
<<<<<<< HEAD
        <ChartCard title="Detalles de Usuario">
=======
        <ChartCard title="Detalles de Usuarios">
>>>>>>> e70a61756a9f4dad045d20d2df1bd0a828184dcb
          <Line {...lineOptions} />
          <ChartLegend legends={lineLegends} />
        </ChartCard>

        <ChartCard title="Visitantes en Línea">
          <Bar {...realTimeUsersBarOptions} />
          <ChartLegend legends={realTimeUsersBarLegends} />
        </ChartCard>
      </div>

      <UsersTable resultsPerPage={10} />
    </div>
  );
};

export default Customers;
