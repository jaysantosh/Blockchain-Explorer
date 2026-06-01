from fastapi import FastAPI
from pydantic import BaseModel
import tensorflow as tf
import numpy as np

# ✅ Load the trained TensorFlow model
model = tf.keras.models.load_model("transaction_model.keras")

# ✅ Initialize FastAPI
app = FastAPI()

# ✅ Define input data format
class TransactionData(BaseModel):
    amount: float
    time: int
    user_rating: int

# ✅ API Endpoint to Predict Transaction Success
@app.post("/predict")
def predict_transaction(data: TransactionData):
    # Convert input to NumPy array & normalize
    input_data = np.array([[data.amount, data.time, data.user_rating]])
    input_data = input_data / input_data.max()  # Normalize like training data

    # ✅ Get prediction from TensorFlow model
    prediction = model.predict(input_data)[0][0]

    # Convert probability to binary result (Threshold = 0.5)
    result = 1 if prediction > 0.5 else 0

    return {"success_prediction": result}

# ✅ Run FastAPI server
if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=5000)
