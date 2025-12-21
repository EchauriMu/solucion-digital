import React from "react";

import InfoCard from "../components/Cards/InfoCard";
import ChartCard from "../components/Chart/ChartCard";
import { Doughnut, Line } from "react-chartjs-2";
import ChartLegend from "../components/Chart/ChartLegend";
import PageTitle from "../components/Typography/PageTitle";
import { ChatIcon, CartIcon, MoneyIcon, PeopleIcon } from "../icons";
import RoundIcon from "../components/RoundIcon";

import {
  doughnutOptions,
  lineOptions,
  doughnutLegends,
  lineLegends,
} from "../utils/demo/chartsData";
import OrdersTable from "../components/OrdersTable";

function Dashboard() {
  return (
    <>
<<<<<<< HEAD
      <PageTitle>Tablero</PageTitle>
=======
      <PageTitle>Panel de Control</PageTitle>
>>>>>>> e70a61756a9f4dad045d20d2df1bd0a828184dcb

      {/* <CTA /> */}

      {/* <!-- Cards --> */}
      <div className="grid gap-6 mb-8 md:grid-cols-2 xl:grid-cols-4">
<<<<<<< HEAD
        <InfoCard title="Clientes Totales" value="765">
=======
        <InfoCard title="Total de clientes" value="765">
>>>>>>> e70a61756a9f4dad045d20d2df1bd0a828184dcb
          <RoundIcon
            icon={PeopleIcon}
            iconColorClass="text-orange-500 dark:text-orange-100"
            bgColorClass="bg-orange-100 dark:bg-orange-500"
            className="mr-4"
          />
        </InfoCard>

<<<<<<< HEAD
        <InfoCard title="Ingresos Totales" value="$ 6,760.89">
=======
        <InfoCard title="Ingresos totales" value="$ 6,760.89">
>>>>>>> e70a61756a9f4dad045d20d2df1bd0a828184dcb
          <RoundIcon
            icon={MoneyIcon}
            iconColorClass="text-green-500 dark:text-green-100"
            bgColorClass="bg-green-100 dark:bg-green-500"
            className="mr-4"
          />
        </InfoCard>

        <InfoCard title="Nuevos Pedidos" value="150">
          <RoundIcon
            icon={CartIcon}
            iconColorClass="text-blue-500 dark:text-blue-100"
            bgColorClass="bg-blue-100 dark:bg-blue-500"
            className="mr-4"
          />
        </InfoCard>

<<<<<<< HEAD
        <InfoCard title="Chats no Leídos" value="15">
=======
        <InfoCard title="Chats sin leer" value="15">
>>>>>>> e70a61756a9f4dad045d20d2df1bd0a828184dcb
          <RoundIcon
            icon={ChatIcon}
            iconColorClass="text-teal-500 dark:text-teal-100"
            bgColorClass="bg-teal-100 dark:bg-teal-500"
            className="mr-4"
          />
        </InfoCard>
      </div>

      <div className="grid gap-6 mb-8 md:grid-cols-2">
<<<<<<< HEAD
        <ChartCard title="Análisis de Usuario">
=======
        <ChartCard title="Análisis de Usuarios">
>>>>>>> e70a61756a9f4dad045d20d2df1bd0a828184dcb
          <Line {...lineOptions} />
          <ChartLegend legends={lineLegends} />
        </ChartCard>

        <ChartCard title="Ingresos">
          <Doughnut {...doughnutOptions} />
          <ChartLegend legends={doughnutLegends} />
        </ChartCard>
      </div>

      <PageTitle>Pedidos</PageTitle>
      <OrdersTable resultsPerPage={10} />
    </>
  );
}

export default Dashboard;
