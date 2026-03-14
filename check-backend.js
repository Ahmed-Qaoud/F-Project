// استخدم import بدل require
import axios from "axios";

async function checkBackend() {
    try {
        const response = await axios.post("http://127.0.0.1:8000/predict", {
            cbc_values: {
                hemoglobin: 11,
                wbc: 5,
                platelets: 200,
                mcv: 85,
                rbc: 4.5,
                mch: 28,
                mchc: 33,
                neut_pct: 60,
                lymp_pct: 30,
                neut_abs: 3.0,
                lymp_abs: 2.0
            },
            top_k: 3
        });

        console.log("✅ Backend connected, Model working!");
        console.log("Response from backend:", response.data);
    } catch (error) {
        if (error.response) {
            console.error("❌ Backend responded with an error:", error.response.status, error.response.data);
        } else if (error.request) {
            console.error("❌ Could not connect to backend. Is it running?");
        } else {
            console.error("❌ Something went wrong:", error.message);
        }
    }
}

checkBackend();