/**
 * Testing setup and utilities for Supabase integration
 */

// Example test for school service
export const schoolServiceTests = {
  async testGetAllSchools() {
    try {
      const response = await fetch("/api/schools")
      const schools = await response.json()
      console.log("✓ Successfully fetched schools:", schools.length)
      return schools
    } catch (error) {
      console.error("✗ Failed to fetch schools:", error)
      throw error
    }
  },

  async testCreateSchool() {
    try {
      const schoolData = {
        name: "Test School",
        district: "Kampala",
        region: "Central",
        category: "secondary",
        phone: "+256701234567",
        email: "test@school.edu",
        website: "https://school.edu",
        description: "Test school for verification",
      }

      const response = await fetch("/api/schools", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(schoolData),
      })

      const result = await response.json()
      console.log("✓ Successfully created school:", result)
      return result
    } catch (error) {
      console.error("✗ Failed to create school:", error)
      throw error
    }
  },

  async testUpdateSchool(id: string) {
    try {
      const updateData = {
        description: "Updated test description",
        rating: 4.5,
      }

      const response = await fetch(`/api/schools/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(updateData),
      })

      const result = await response.json()
      console.log("✓ Successfully updated school:", result)
      return result
    } catch (error) {
      console.error("✗ Failed to update school:", error)
      throw error
    }
  },
}

// Example test for bursary service
export const bursaryServiceTests = {
  async testGetAllBursaries() {
    try {
      const response = await fetch("/api/bursaries")
      const bursaries = await response.json()
      console.log("✓ Successfully fetched bursaries:", bursaries.length)
      return bursaries
    } catch (error) {
      console.error("✗ Failed to fetch bursaries:", error)
      throw error
    }
  },

  async testCreateBursary() {
    try {
      const bursaryData = {
        title: "Test Bursary",
        amount: 1000000,
        currency: "UGX",
        deadline: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000)
          .toISOString()
          .split("T")[0],
        description: "Test bursary for verification",
        eligibility: "A-level students",
        organization: "Test Organization",
        contact_email: "contact@test.org",
        status: "open",
      }

      const response = await fetch("/api/bursaries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(bursaryData),
      })

      const result = await response.json()
      console.log("✓ Successfully created bursary:", result)
      return result
    } catch (error) {
      console.error("✗ Failed to create bursary:", error)
      throw error
    }
  },
}

// Example test for auth
export const authTests = {
  async testRegister() {
    try {
      const response = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: "test@example.com",
          password: "TestPassword123!",
        }),
      })

      const result = await response.json()
      console.log("✓ Successfully registered user:", result)
      return result
    } catch (error) {
      console.error("✗ Failed to register:", error)
      throw error
    }
  },

  async testSignIn() {
    try {
      const response = await fetch("/api/auth/signin", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: "test@example.com",
          password: "TestPassword123!",
        }),
      })

      const result = await response.json()
      console.log("✓ Successfully signed in:", result)
      return result
    } catch (error) {
      console.error("✗ Failed to sign in:", error)
      throw error
    }
  },
}

// Run all tests
export async function runAllTests() {
  console.log("🧪 Starting API tests...\n")

  try {
    console.log("Testing Schools API:")
    await schoolServiceTests.testGetAllSchools()
    await schoolServiceTests.testCreateSchool()

    console.log("\nTesting Bursaries API:")
    await bursaryServiceTests.testGetAllBursaries()
    await bursaryServiceTests.testCreateBursary()

    console.log("\nTesting Authentication API:")
    await authTests.testRegister()
    // await authTests.testSignIn()

    console.log("\n✅ All tests completed!")
  } catch (error) {
    console.error("\n❌ Test suite failed:", error)
  }
}
