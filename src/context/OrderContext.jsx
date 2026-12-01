import React, { createContext, useContext, useState, useEffect } from 'react';

const OrderContext = createContext();

const INITIAL_ORDERS = [
  {
    id: "HB-8492",
    customerName: "Aarav M.",
    deliveryLocation: "Room 402, Hostel, Panipat",
    items: [
      { name: "Sprouted Moong Paneer Chilla (2 pcs)", qty: 1, price: 139 },
      { name: "Wild Berry & Chia Seed Smoothie", qty: 1, price: 129 }
    ],
    total: 268,
    status: "in_prep", // "placed", "in_prep", "ready", "out_for_delivery", "delivered"
    statusLabel: "Cooking in Kitchen",
    placedAt: "4 mins ago",
    estimatedDelivery: "18 mins",
    rider: {
      name: "Demo Rider 1",
      phone: "",
      vehicle: "Eco EV Scooter (Demo)"
    }
  },
  {
    id: "HB-8491",
    customerName: "Neha K.",
    deliveryLocation: "Desk 12, Model Town, Panipat",
    items: [
      { name: "Oats & Beetroot Veggie Burger", qty: 1, price: 169 }
    ],
    total: 169,
    status: "ready",
    statusLabel: "Ready for Pickup",
    placedAt: "8 mins ago",
    estimatedDelivery: "14 mins",
    rider: {
      name: "Demo Rider 2",
      phone: "",
      vehicle: "Electric Bike (Demo)"
    }
  },
  {
    id: "HB-8490",
    customerName: "Karan P.",
    deliveryLocation: "Sector 11, Panipat",
    items: [
      { name: "Zesty Quinoa & Roasted Chickpea Bowl", qty: 1, price: 189 },
      { name: "Wild Berry & Chia Smoothie", qty: 1, price: 129 }
    ],
    total: 318,
    status: "placed",
    statusLabel: "Order Received",
    placedAt: "1 min ago",
    estimatedDelivery: "22 mins",
    rider: null
  },
  {
    id: "HB-8410",
    customerName: "Ananya S.",
    deliveryLocation: "Room 304, Girls Hostel, Panipat",
    items: [
      { name: "Sprouted Moong & Paneer Chilla (2 pcs)", qty: 1, price: 139 },
      { name: "Zesty Quinoa & Roasted Chickpea Bowl", qty: 1, price: 189 }
    ],
    total: 328,
    status: "delivered",
    statusLabel: "Delivered Yesterday",
    placedAt: "Yesterday at 1:15 PM",
    estimatedDelivery: "Completed",
    rider: {
      name: "Demo Rider 1",
      phone: ""
    }
  }
];

export function OrderProvider({ children }) {
  const [orders, setOrders] = useState(() => {
    try {
      const saved = localStorage.getItem('healthybite_orders');
      return saved ? JSON.parse(saved) : INITIAL_ORDERS;
    } catch {
      return INITIAL_ORDERS;
    }
  });

  const [isKitchenOnline, setIsKitchenOnline] = useState(true);

  useEffect(() => {
    try {
      localStorage.setItem('healthybite_orders', JSON.stringify(orders));
    } catch (e) {
      console.error(e);
    }
  }, [orders]);

  const placeOrder = (cartItems, total, deliveryAddress, note, paymentMethod = "UPI") => {
    const newOrderId = `HB-${Math.floor(1000 + Math.random() * 9000)}`;
    const newOrder = {
      id: newOrderId,
      customerName: "Ananya S.",
      deliveryLocation: `${deliveryAddress.line1}, ${deliveryAddress.line2}`,
      deliveryNote: note,
      paymentMethod,
      items: cartItems.map(item => ({
        name: item.name,
        qty: item.quantity,
        price: item.price,
        portion: item.portion,
        dips: item.dips
      })),
      total,
      status: "placed",
      statusLabel: "Order Received by Kitchen",
      placedAt: "Just now",
      estimatedDelivery: "22 mins",
      rider: {
        name: "Devendra Verma",
        phone: "",
        vehicle: "Ather 450X (Demo)"
      }
    };

    setOrders(prev => [newOrder, ...prev]);
    return newOrderId;
  };

  const updateOrderStatus = (orderId, newStatus, newLabel) => {
    setOrders(prev => prev.map(o => {
      if (o.id === orderId) {
        return {
          ...o,
          status: newStatus,
          statusLabel: newLabel || getStatusLabel(newStatus)
        };
      }
      return o;
    }));
  };

  const getStatusLabel = (status) => {
    switch (status) {
      case "placed": return "Order Received";
      case "in_prep": return "Cooking / In Prep";
      case "ready": return "Ready for Pickup";
      case "out_for_delivery": return "Rider on the Way";
      case "delivered": return "Delivered Safely";
      default: return status;
    }
  };

  return (
    <OrderContext.Provider value={{
      orders,
      isKitchenOnline,
      setIsKitchenOnline,
      placeOrder,
      updateOrderStatus
    }}>
      {children}
    </OrderContext.Provider>
  );
}

export function useOrders() {
  const context = useContext(OrderContext);
  if (!context) {
    throw new Error("useOrders must be used within an OrderProvider");
  }
  return context;
}
