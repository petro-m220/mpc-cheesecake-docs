import type { SidebarsConfig } from "@docusaurus/plugin-content-docs";

const sidebar: SidebarsConfig = {
  apisidebar: [
    {
      type: "doc",
      id: "api/maryps-cheesecake-api-mpc",
    },
    {
      type: "category",
      label: "Витрина (Menu)",
      items: [
        {
          type: "doc",
          id: "api/list-cheesecakes",
          label: "Получить каталог чизкейков",
          className: "api-method get",
        },
        {
          type: "doc",
          id: "api/get-cheesecake-by-id",
          label: "Получить детали чизкейка",
          className: "api-method get",
        },
      ],
    },
    {
      type: "category",
      label: "Заказы (Orders)",
      items: [
        {
          type: "doc",
          id: "api/create-order",
          label: "Оформить заказ на чизкейк",
          className: "api-method post",
        },
        {
          type: "doc",
          id: "api/get-order-by-id",
          label: "Проверить статус заказа",
          className: "api-method get",
        },
        {
          type: "doc",
          id: "api/cancel-order",
          label: "Отменить заказ",
          className: "api-method post",
        },
      ],
    },
  ],
};

export default sidebar.apisidebar;
