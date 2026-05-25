const axios = require('axios');

async function test() {
  try {
    const res = await axios.put('http://localhost:8082/orders/7', {
      pickup: "Test Pickup",
      destination: "Test Dest"
    }, {
      headers: {
        "Content-Type": "application/json"
      }
    });
    console.log("SUCCESS:", res.status, res.data);
  } catch (e) {
    console.log("ERROR:", e.response ? e.response.status : e.message);
    if (e.response) {
      console.log(e.response.data);
    }
  }
}

test();
