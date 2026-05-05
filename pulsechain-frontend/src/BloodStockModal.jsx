import React from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function BloodStockModal({ isOpen, onClose, stocks }) {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <motion.div
            className="bg-white rounded-lg shadow-lg p-6 w-96"
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.8, opacity: 0 }}
            transition={{ type: "spring", stiffness: 300, damping: 25 }}
          >
            <h2 className="text-xl font-bold mb-4">🩸 Blood Stock</h2>
            {stocks && stocks.length > 0 ? (
              <ul className="space-y-2">
                {stocks.map((b) => (
                  <li key={b.blood_group} className="flex justify-between">
                    <span>{b.blood_group}</span>
                    <span className="font-semibold">{b.units_available} units</span>
                  </li>
                ))}
              </ul>
            ) : (
              <p>No blood stock data available</p>
            )}
            <button
              onClick={onClose}
              className="mt-4 bg-red-500 text-white px-4 py-2 rounded"
            >
              Close
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}