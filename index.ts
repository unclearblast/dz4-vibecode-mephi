type DeliveryMethod = "pickup" | "courier";

interface Order {
  name: string;
  price: number;
  quantity: number;
  delivery: DeliveryMethod;
  urgent: boolean;
}

interface OrderTotals {
  subtotal: number;
  deliveryCost: number;
  urgentCost: number;
  total: number;
}

function calculateOrder(order: Order): OrderTotals {
  const subtotal = order.price * order.quantity;
  const deliveryCost = order.delivery === "courier" ? 300 : 0;
  const urgentCost = order.urgent ? 500 : 0;
  const total = subtotal + deliveryCost + urgentCost;
  return { subtotal, deliveryCost, urgentCost, total };
}

function validateOrder(order: Order): string | null {
  if (typeof order.name !== "string" || order.name.trim() === "") {
    return "название не должно быть пустым";
  }
  if (!Number.isFinite(order.price) || order.price < 0) {
    return "цена должна быть неотрицательным конечным числом";
  }
  if (!Number.isInteger(order.quantity) || order.quantity <= 0) {
    return "количество должно быть целым числом больше 0";
  }
  return null;
}

function printOrder(order: Order): void {
  const error = validateOrder(order);
  if (error !== null) {
    console.log(`Ошибка заказа «${order.name}»: ${error}`);
    return;
  }
  const t = calculateOrder(order);
  console.log(
    `${order.name} | подытог: ${t.subtotal} | доставка: ${t.deliveryCost} | срочность: ${t.urgentCost} | итого: ${t.total}`
  );
}

const orders: Order[] = [
  { name: "Набор стикеров", price: 250,  quantity: 4, delivery: "pickup",  urgent: false },
  { name: "Футболка",       price: 1200, quantity: 2, delivery: "courier", urgent: true  },
  { name: "Значок",         price: 150,  quantity: 0, delivery: "pickup",  urgent: false },
  { name: "Плакат",         price: -100, quantity: 1, delivery: "courier", urgent: false },
];

for (const order of orders) {
  printOrder(order);
}
