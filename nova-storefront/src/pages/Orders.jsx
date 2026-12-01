
import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  Package,
  Search,
  ArrowRight,
  Trash2,
  ShoppingBag,
  X,
  Download
} from "lucide-react";
import { useCart } from "../context/CartContext";

export default function Orders() {
  const { restoreItems } = useCart();

  const [search, setSearch] = useState("");
  const [orders, setOrders] = useState(() => {
    try {
      const saved = JSON.parse(
        localStorage.getItem("nova-orders") || "[]"
      );
      return Array.isArray(saved) ? saved : [];
    } catch {
      return [];
    }
  });

  const [selectedOrder, setSelectedOrder] = useState(null);
  const [message, setMessage] = useState("");

  const filteredOrders = useMemo(() => {
    return orders.filter((order) =>
      String(order.orderId || "")
        .toLowerCase()
        .includes(search.toLowerCase())
    );
  }, [orders, search]);

  const deleteOrder = (restoreToCart) => {
    if (!selectedOrder) return;

    const orderToDelete = selectedOrder;

    try {
      if (restoreToCart) {
        const restored = restoreItems(orderToDelete.items);

        if (!restored) {
          setMessage("Unable to restore the products. The order was not deleted.");
          setSelectedOrder(null);
          return;
        }
      }

      const updatedOrders = orders.filter(
        (order) =>
          order.orderId !== orderToDelete.orderId
      );

      localStorage.setItem(
        "nova-orders",
        JSON.stringify(updatedOrders)
      );

      setOrders(updatedOrders);
      setSelectedOrder(null);

      setMessage(
        restoreToCart
          ? "Order deleted and products restored to your bag!"
          : "Order successfully deleted."
      );
    } catch (error) {
      console.error("Order deletion failed:", error);
      setMessage("Something went wrong. Please try again.");
      setSelectedOrder(null);
    }
  };

  return (
    <main className="min-h-screen bg-[#f5f4f0] px-5 py-14 md:px-8">
      <div className="mx-auto max-w-5xl">

        <p className="text-xs font-bold uppercase tracking-[0.25em] text-lime-700">
          Your account
        </p>

        <div className="mt-3 flex flex-wrap items-end justify-between gap-4">
          <div>
            <h1 className="text-4xl font-black tracking-tight text-[#111114] md:text-5xl">
              My Orders<span className="text-[#a4cf42]">.</span>
            </h1>

            <p className="mt-3 text-sm text-gray-500">
              View and manage your previous purchases.
            </p>
          </div>

          <Link
            to="/shop"
            className="rounded-full bg-[#111114] px-6 py-3 text-sm font-bold text-white transition hover:bg-[#303038]"
          >
            Continue Shopping
          </Link>
        </div>

        {message && (
          <div className="mt-6 flex items-center justify-between rounded-xl border border-lime-200 bg-lime-50 px-4 py-3 text-sm text-lime-900">
            <p>{message}</p>
            <button onClick={() => setMessage("")} aria-label="Dismiss message">
              <X size={17} />
            </button>
          </div>
        )}

        <div className="mt-10 flex items-center gap-3 rounded-2xl border border-black/5 bg-white px-5 py-4">
          <Search className="text-gray-400" size={20} />

          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by Order ID..."
            className="w-full bg-transparent text-sm outline-none"
          />
        </div>

        <div className="mt-8 space-y-5">

          {filteredOrders.length === 0 ? (
            <div className="rounded-3xl border border-black/5 bg-white p-12 text-center">
              <Package className="mx-auto text-gray-400" size={45} />

              <h2 className="mt-5 text-xl font-bold text-[#111114]">
                No orders found
              </h2>

              <p className="mt-2 text-sm text-gray-500">
                Your previous orders will appear here.
              </p>

              <Link
                to="/shop"
                className="mt-6 inline-flex rounded-full bg-[#111114] px-7 py-3 text-sm font-bold text-white"
              >
                Start Shopping
              </Link>
            </div>
          ) : (
            filteredOrders.map((order, index) => (
              <div
                key={order.orderId || index}
                className="rounded-3xl border border-black/5 bg-white p-6 shadow-sm transition hover:shadow-md md:p-8"
              >

                <div className="flex flex-wrap justify-between gap-5">

                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-gray-400">
                      Order ID
                    </p>

                    <h3 className="mt-2 font-bold text-[#111114]">
                      {order.orderId}
                    </h3>

                    <p className="mt-2 text-xs text-gray-500">
                      {order.placedAt
                        ? new Date(order.placedAt).toLocaleString("en-IN")
                        : "Date not available"}
                    </p>
                  </div>

                  <div className="text-right">
                    <p className="text-xs font-semibold uppercase tracking-wider text-gray-400">
                      Order Total
                    </p>

                    <p className="mt-2 text-2xl font-black text-[#111114]">
                      ₹{Number(order.total || 0).toLocaleString("en-IN")}
                    </p>

                    <p className="mt-1 text-xs text-lime-700">
                      {order.status || "Order confirmed"}
                    </p>
                  </div>

                </div>

                <div className="mt-6 border-t border-gray-100 pt-5">

                  <p className="text-sm font-semibold text-gray-600">
                    {order.items?.length || 0} product entries
                  </p>

                  <div className="mt-4 space-y-3">
                    {(order.items || []).map((item, itemIndex) => (
                      <div
                        key={`${item.id}-${item.variant}-${itemIndex}`}
                        className="flex justify-between gap-3 text-sm"
                      >
                        <div>
                          <p className="font-medium text-[#111114]">
                            {item.name}
                          </p>

                          <p className="mt-1 text-xs text-gray-400">
                            Variant: {item.variant} · Qty: {item.quantity}
                          </p>
                        </div>

                        <p className="font-semibold text-gray-700">
                          ₹{(
                            Number(item.price || 0) *
                            Number(item.quantity || 0)
                          ).toLocaleString("en-IN")}
                        </p>
                      </div>
                    ))}
                  </div>

                </div>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-gray-100 pt-5">

                  <Link
                    to={`/order-confirmation/${order.orderId}`}
                    className="inline-flex items-center gap-2 text-sm font-bold text-lime-700 hover:text-lime-900"
                  >
                    View Order Details
                    <ArrowRight size={16} />
                  </Link>

                  <button
                    onClick={() => setSelectedOrder(order)}
                    className="inline-flex items-center gap-2 rounded-full border border-red-200 px-5 py-2.5 text-sm font-semibold text-red-600 transition hover:bg-red-50"
                  >
                    <Trash2 size={15} />
                    Delete Order
                  </button>

                </div>

              </div>
            ))
          )}

        </div>
      </div>

      {/* Delete Order Confirmation Dialog */}
      {selectedOrder && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 px-4 backdrop-blur-sm">

          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="delete-order-title"
            className="w-full max-w-md rounded-3xl bg-[#f5f4f0] p-7 shadow-2xl"
          >

            <div className="flex items-center justify-between">
              <div className="grid h-12 w-12 place-items-center rounded-full bg-red-100 text-red-600">
                <Trash2 size={22} />
              </div>

              <button
                onClick={() => setSelectedOrder(null)}
                aria-label="Close dialog"
                className="rounded-full p-2 text-gray-500 hover:bg-gray-200"
              >
                <X size={20} />
              </button>
            </div>

            <h2
              id="delete-order-title"
              className="mt-5 text-2xl font-black text-[#111114]"
            >
              Delete this order?
            </h2>

            <p className="mt-3 text-sm leading-6 text-gray-600">
              Are you sure you want to remove order{" "}
              <strong>{selectedOrder.orderId}</strong> from your order history?
            </p>

            <div className="mt-6 rounded-2xl border border-black/5 bg-white p-4">
              <p className="text-sm font-bold text-[#111114]">
                What would you like to do with the products?
              </p>

              <p className="mt-2 text-xs leading-5 text-gray-500">
                You can restore the ordered products to your shopping bag or simply delete the order.
              </p>
            </div>

            <div className="mt-5 space-y-3">

              <button
                onClick={() => deleteOrder(true)}
                className="flex w-full items-center justify-center gap-2 rounded-full bg-[#111114] px-5 py-3.5 text-sm font-bold text-white transition hover:bg-[#303038]"
              >
                <ShoppingBag size={17} />
                Yes, move products to my bag
              </button>

              <button
                onClick={() => deleteOrder(false)}
                className="w-full rounded-full border border-black/10 bg-white px-5 py-3.5 text-sm font-bold text-[#111114] transition hover:bg-gray-100"
              >
                No, just delete the order
              </button>

              <button
                onClick={() => setSelectedOrder(null)}
                className="w-full py-2 text-sm font-semibold text-gray-500 hover:text-black"
              >
                Cancel
              </button>

            </div>

          </div>
        </div>
      )}

    </main>
  );
}
