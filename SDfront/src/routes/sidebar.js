/**
 * ⚠ These are used just to render the Sidebar!
 * You can include any link here, local or external.
 *
 * If you're looking to actual Router routes, go to
 * `routes/index.js`
 */
const routes = [
  {
    path: "/app/dashboard", // the url
    icon: "HomeIcon", // the component being exported from icons/index.js
    name: "Panel de Control", // name that appear in Sidebar
  },
  {
    path: "/app/orders",
    icon: "CartIcon",
    name: "Pedidos",
  },
  {
    icon: "TruckIcon",
    name: "Productos",
    routes: [
      {
        path: "/app/all-products",
        name: "Todos los Productos",
      },
      {
        path: "/app/add-product",
        name: "Agregar Producto",
      },
    ],
  },
  {
    path: "/app/customers",
    icon: "GroupIcon",
    name: "Clientes",
  },
  {
    path: "/app/chats",
    icon: "ChatIcon",
    name: "Chats",
  },
  {
    path: "/app/manage-profile",
    icon: "UserIcon",
    name: "Perfil",
  },
  {
    path: "/app/settings",
    icon: "OutlineCogIcon",
    name: "Configuración",
  },
  {
    path: "/app/logout",
    icon: "OutlineLogoutIcon",
    name: "Cerrar Sesión",
  },
];

export default routes;
