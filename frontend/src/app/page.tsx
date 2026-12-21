"use client";

import { motion } from "framer-motion";
import { pageVariants } from "@/constants/animations";

export default function Home() {
  return (
<main className="min-h-screen flex items-center justify-center bg-gray-50">
  <motion.div
  initial="initial"
  animate="animate"
  exit="exit"
  variants={pageVariants}
  className="text-center"
>
<h1 className="text-4xl font-bold text-gray-900 mb-4">
  Client & Project Management Portal
</h1>
<p className="text-lg text-gray-600">
  Built with Next.js, Framer Motion, and React Toastify
</p>
  </motion.div>
</main>
  );
}

