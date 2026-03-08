"use client"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import { DataTable } from "@/components/DataTable"
import { FormModal } from "@/components/FormModal"
import { useToast } from "@/contexts/ToastContext"
import { getAllSchools, createNewSchool, updateExistingSchool, deleteExistingSchool } from "@/services/schoolService"

export default function AdminSchoolsPage() {
  const [schools, setSchools] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [isFormOpen, setIsFormOpen] = useState(false)
  const [selectedSchool, setSelectedSchool] = useState<any>(null)
  const { showToast } = useToast()

  // Fetch schools
  useEffect(() => {
    const fetchSchools = async () => {
      try {
        setLoading(true)
        const data = await getAllSchools()
        setSchools(data)
      } catch (error: any) {
        showToast("Error fetching schools: " + error.message, "error")
      } finally {
        setLoading(false)
      }
    }

    fetchSchools()
  }, [])

  const handleCreate = async (formData: any) => {
    try {
      const newSchool = await createNewSchool(formData)
      setSchools([newSchool, ...schools])
      showToast("School created successfully!", "success")
      setIsFormOpen(false)
    } catch (error: any) {
      showToast("Error creating school: " + error.message, "error")
    }
  }

  const handleEdit = async (formData: any) => {
    if (!selectedSchool) return

    try {
      const updated = await updateExistingSchool(selectedSchool.id, formData)
      setSchools(schools.map((s) => (s.id === selectedSchool.id ? updated : s)))
      showToast("School updated successfully!", "success")
      setIsFormOpen(false)
      setSelectedSchool(null)
    } catch (error: any) {
      showToast("Error updating school: " + error.message, "error")
    }
  }

  const handleDelete = async (school: any) => {
    if (confirm("Are you sure you want to delete this school?")) {
      try {
        await deleteExistingSchool(school.id)
        setSchools(schools.filter((s) => s.id !== school.id))
        showToast("School deleted successfully!", "success")
      } catch (error: any) {
        showToast("Error deleting school: " + error.message, "error")
      }
    }
  }

  const handleEditClick = (school: any) => {
    setSelectedSchool(school)
    setIsFormOpen(true)
  }

  const handleCloseForm = () => {
    setIsFormOpen(false)
    setSelectedSchool(null)
  }

  const columns = [
    { key: "name", label: "School Name" },
    { key: "district", label: "District" },
    { key: "category", label: "Category" },
    { key: "phone", label: "Phone" },
    { key: "email", label: "Email" },
    {
      key: "rating",
      label: "Rating",
      render: (rating: number) => rating ? `${rating}/5` : "N/A",
    },
  ]

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="p-6"
    >
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-dark-blue">Manage Schools</h1>
        <button
          onClick={() => {
            setSelectedSchool(null)
            setIsFormOpen(true)
          }}
          className="px-4 py-2 bg-gold text-white rounded-lg hover:bg-yellow-600 transition-colors"
        >
          + Add School
        </button>
      </div>

      <DataTable
        columns={columns}
        data={schools}
        loading={loading}
        onEdit={handleEditClick}
        onDelete={handleDelete}
      />

      <FormModal
        isOpen={isFormOpen}
        title={selectedSchool ? "Edit School" : "Create School"}
        fields={[
          {
            name: "name",
            label: "School Name",
            type: "text",
            required: true,
            placeholder: "Enter school name",
          },
          {
            name: "district",
            label: "District",
            type: "text",
            required: true,
            placeholder: "e.g., Kampala",
          },
          {
            name: "region",
            label: "Region",
            type: "text",
            required: true,
            placeholder: "e.g., Central",
          },
          {
            name: "category",
            label: "Category",
            type: "select",
            required: true,
            options: [
              { label: "Primary", value: "primary" },
              { label: "Secondary", value: "secondary" },
              { label: "University", value: "university" },
            ],
          },
          {
            name: "phone",
            label: "Phone",
            type: "text",
            required: true,
            placeholder: "+256701234567",
          },
          {
            name: "email",
            label: "Email",
            type: "email",
            required: true,
            placeholder: "contact@school.edu",
          },
          {
            name: "website",
            label: "Website",
            type: "text",
            placeholder: "https://school.edu",
          },
          {
            name: "address",
            label: "Address",
            type: "text",
            placeholder: "Physical address",
          },
          {
            name: "rating",
            label: "Rating (0-5)",
            type: "number",
            placeholder: "4.5",
          },
          {
            name: "students_count",
            label: "Student Count",
            type: "number",
            placeholder: "500",
          },
          {
            name: "description",
            label: "Description",
            type: "textarea",
            placeholder: "School description",
          },
        ]}
        onSubmit={selectedSchool ? handleEdit : handleCreate}
        onClose={handleCloseForm}
        initialData={selectedSchool}
      />
    </motion.div>
  )
}
