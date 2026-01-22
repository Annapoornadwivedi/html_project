const BASE_URL = 'https://jsonplaceholder.typicode.com/posts';

async function runProfessionalApiTest() {
    console.log("🚀 Starting Full API Test Suite...\n");

    try {
        // 1. CREATE (POST)
        console.log("🔹 Testing POST: Creating new data...");
        const postRes = await fetch(BASE_URL, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ title: 'Final Test', body: 'Learning Professional API Testing', userId: 1 })
        });
        if (!postRes.ok) throw new Error(`POST Failed: ${postRes.status}`);
        const postData = await postRes.json();
        console.log("✅ Created:", postData);

        // 2. READ (GET)
        console.log("\n🔹 Testing GET: Fetching data...");
        const getRes = await fetch(`${BASE_URL}/1`);
        if (!getRes.ok) throw new Error(`GET Failed: ${getRes.status}`);
        const getData = await getRes.json();
        console.log("✅ Fetched Title:", getData.title);

        // 3. UPDATE (PUT)
        console.log("\n🔹 Testing PUT: Updating existing data...");
        const putRes = await fetch(`${BASE_URL}/1`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ id: 1, title: 'Updated Professionally', body: 'Error handling added', userId: 1 })
        });
        if (!putRes.ok) throw new Error(`PUT Failed: ${putRes.status}`);
        const putData = await putRes.json();
        console.log("✅ Updated Data:", putData);

        // 4. DELETE
        console.log("\n🔹 Testing DELETE: Removing data...");
        const delRes = await fetch(`${BASE_URL}/1`, { method: 'DELETE' });
        if (!delRes.ok) throw new Error(`DELETE Failed: ${delRes.status}`);
        console.log("✅ Delete Successful (Status 200)");

    } catch (error) {
        
        console.error("\n❌ TEST FAILED!");
        console.error("Reason:", error.message);
    } finally {
        console.log("\n🏁 --- API Testing Session Finished ---");
    }
}

runProfessionalApiTest();