"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { toast } from "react-toastify";
import { useRouter, useRouter } from "next/navigation";

interface Client {
  id: number;
  name: string;
  email: string;
  company: string | null;
  phone: string | null;
  address: string | null;
}

export default function ClientEditPage({ params }: { params: { id: string } }) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    phone: "",
    address: "",
  });
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    fetchClient();
  }, []);

  const fetchClients = async () => {
    try {
      const res = await fetch(`http://127.0.0.1:8000/api/clients/${params.id}`);
      const data = await res.json();
      setFormData({
        name: data.data?.name || "",
        email: data.data?.email || "",
        company: data.data?.company || "",
        phone: data.data?.phone || "",
        address: data.data?.address || "",
      });
    } catch (error) {
      toast.error("Failed to load client");
    } finally {
      setLoading(false);
    }
  };