"use client"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import { DataTable } from "@/components/DataTable"
import { FormModal } from "@/components/FormModal"
import { useToast } from "@/contexts/ToastContext"
import { getAllBursaries, createNewBursary, updateExistingBursary, deleteExistingBursary } from "@/services/bursaryService"

export default function AdminBursariesPage() {
  const [bursaries, setBursaries] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [isFormOpen, setIsFormOpen] = useState(false)
  const [selectedBursary, setSelectedBursary] = useState<any>(null)
  const { showToast } = useToast()

  useEffect(() => {
    const fetchBursaries = async () => {
      try {
        setLoading(true)
        const data = await getAllBursaries()
        setBursaries(data)
      } catch (error: any) {
        showToast("Error fetching bursaries: " + error.message, "error")
      } finally {
        setLoading(false)
      }
    }

    fetchBursaries()
  }, [])

  const handleCreate = async (formData: any) => {
    try {
      const newBursary = await createNewBursary(formData)
      setBursaries([newBursary, ...bursaries])
      showToast("Bursary created successfully!", "success")
      setIsFormOpen(false)
    } catch (error: any) {
      showToast("Error creating bursary: " + error.message, "error")
    }
  }

  const handleEdit = async (formData: any) => {
    if (!selectedBursary) return

    try {
      const updated = await updateExistingBursary(selectedBursary.id, formData)
      setBursaries(bursaries.map((b) => (b.id === selectedBursary.id ? updated : b)))
      showToast("Bursary updated successfully!", "success")
      setIsFormOpen(false)
      setSelectedBursary(null)
    } catch (error: any) {
      showToast("Error updating bursary: " + error.message, "error")
    }
  }

  const handleDelete = async (bursary: any) => {
    if (confirm("Are you sure you want to delete this bursary?")) {
      try {
        await deleteExistingBursary(bursary.id)
        setBursaries(bursaries.filter((b) => b.id !== bursary.id))
        showToast("Bursary deleted successfully!", "success")
      } catch (error: any) {
        showToast("Error deleting bursary: " + error.message, "error")
      }
    }
  }

  const handleEditClick = (bursary: any) => {
    setSelectedBursary(bursary)
    setIsFormOpen(true)
  }

  const handleCloseForm = () => {
    setIsFormOpen(false)
    setSelectedBursary(null)
  }

  const columns = [
    { key: "title", label: "Title" },
    { key: "organization", label: "Organization" },
    {
      key: "amount",
      label: "Amount",
      render: (amount: number) => `UGX ${amount.toLocaleString()}`,
    },
    { key: "deadline", label: "Deadline" },
    { key: "status", label: "Status" },
  ]

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="p-6"
    >
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-dark-blue">Manage Bursaries</h1>
        <button
          onClick={() => {
            setSelectedBursary(null)
            setIsFormOpen(true)
          }}
          className="px-4 py-2 bg-gold text-white rounded-lg hover:bg-yellow-600 transition-colors"
        >
          + Add Bursary
        </button>
      </div>

      <DataTable
        columns={columns}
        data={bursaries}
        loading={loading}
        onEdit={handleEditClick}
        onDelete={handleDelete}
      />

      <FormModal
        isOpen={isFormOpen}
        title={selectedBursary ? "Edit Bursary" : "Create Bursary"}
        fields={[
          {
            name: "title",
            label: "Bursary Title",
            type: "text",
            required: true,
            placeholder: "Enter bursary title",
          },
          {
            name: "amount",
            label: "Amount (UGX)",
            type: "number",
            required: true,
            placeholder: "1000000",
          },
          {
            name: "deadline",
            label: "Deadline",
            type: "date",
            required: true,
          },
          {
            name: "description",
            label: "Description",
            type: "textarea",
            required: true,
            placeholder: "Detailed description",
          },
          {
            name: "eligibility",
            label: "Eligibility",
            type: "textarea",
            required: true,
            placeholder: "Who can apply",
          },
          {
            name: "organization",
            label: "Organization",
            type: "text",
            required: true,
            placeholder: "Organization name",
          },
          {
            name: "contact_email",
            label: "Contact Email",
            type: "email",
            required: true,
            placeholder: "contact@org.com",
          },
          {
            name: "status",
            label: "Status",
            type: "select",
            required: true,
            options: [
              { label: "Open", value: "open" },
              { label: "Closed", value: "closed" },
              { label: "Suspended", value: "suspended" },
            ],
          },
        ]}
        onSubmit={selectedBursary ? handleEdit : handleCreate}
        onClose={handleCloseForm}
        initialData={selectedBursary}
      />
    </motion.div>
  )
}
