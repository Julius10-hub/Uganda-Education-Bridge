import dotenv from "dotenv"

dotenv.config({ path: ".env.local" })

const baseUrl = "http://localhost:3000/api"
let testResults = { passed: 0, failed: 0, tests: [] }

async function test(name, fn) {
  try {
    await fn()
    testResults.passed++
    testResults.tests.push({ name, status: "✅ PASS" })
    console.log(`✅ ${name}`)
  } catch (error) {
    testResults.failed++
    testResults.tests.push({ name, status: "❌ FAIL", error: error.message })
    console.log(`❌ ${name}: ${error.message}`)
  }
}

async function apiCall(method, endpoint, body = null) {
  const options = {
    method,
    headers: { "Content-Type": "application/json" }
  }
  if (body) options.body = JSON.stringify(body)
  
  const response = await fetch(`${baseUrl}${endpoint}`, options)
  const data = await response.json()
  
  if (!response.ok) throw new Error(data?.message || response.statusText)
  return data
}

async function runTests() {
  console.log("🧪 Running Comprehensive API Tests\n")

  // Test 1: Get All Schools
  await test("GET /api/schools - Retrieve all schools", async () => {
    const data = await apiCall("GET", "/schools")
    if (!Array.isArray(data)) throw new Error("Expected array")
  })

  // Test 2: Get Single School
  await test("GET /api/schools/[id] - Retrieve single school", async () => {
    const schools = await apiCall("GET", "/schools")
    if (schools.length === 0) throw new Error("No schools found")
    const data = await apiCall("GET", `/schools/${schools[0].id}`)
    if (!data.id) throw new Error("School not found")
  })

  // Test 3: Create School
  await test("POST /api/schools - Create new school", async () => {
    const schoolData = {
      name: "Test School " + Date.now(),
      district: "Test District",
      region: "Central",
      category: "primary",
      phone: "+256700000000",
      email: "test+" + Date.now() + "@school.edu"
    }
    const data = await apiCall("POST", "/schools", schoolData)
    if (!data.id) throw new Error("School not created")
  })

  // Test 4: Get Bursaries
  await test("GET /api/bursaries - Retrieve all bursaries", async () => {
    const data = await apiCall("GET", "/bursaries")
    if (!Array.isArray(data)) throw new Error("Expected array")
  })

  // Test 5: Get Jobs
  await test("GET /api/jobs - Retrieve all jobs", async () => {
    const data = await apiCall("GET", "/jobs")
    if (!Array.isArray(data)) throw new Error("Expected array")
  })

  // Test 6: Get Activities
  await test("GET /api/activities - Retrieve all activities", async () => {
    const data = await apiCall("GET", "/activities")
    if (!Array.isArray(data)) throw new Error("Expected array")
  })

  console.log("\n" + "=".repeat(60))
  console.log(`📊 TEST RESULTS:`)
  console.log(`✅ Passed: ${testResults.passed}`)
  console.log(`❌ Failed: ${testResults.failed}`)
  console.log(`📈 Total: ${testResults.tests.length}`)

  if (testResults.failed === 0) {
    console.log("\n🎉 All tests passed! Your API is working perfectly.")
  } else {
    console.log("\n⚠️  Some tests failed. Check the output above.")
  }

  console.log("\n" + "=".repeat(60) + "\n")
}

runTests().catch(error => {
  console.error("Fatal error:", error)
  process.exit(1)
})
