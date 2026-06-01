import tensorflow as tf
import numpy as np
import pandas as pd

# ✅ Create dummy transaction dataset
data = {
    "amount": [10, 50, 100, 500, 1000, 2000, 5000],
    "time": [1, 5, 10, 15, 20, 25, 30],  # Minutes since last transaction
    "user_rating": [5, 4, 3, 5, 2, 1, 4],  # User's credibility score
    "success": [1, 1, 1, 0, 0, 0, 1]  # 1 = Success, 0 = Failure
}

df = pd.DataFrame(data) #converting data to table like structure


X = df.drop(columns=["success"]) # removing the success column becoz in hte input we require only the parameters which gives us output 
y = df["success"]# taking the output for learning as a label 

# ✅ Normalize Data
X = X / X.max()

# ✅ Build TensorFlow Model
model = tf.keras.Sequential([
    tf.keras.layers.Dense(16, activation="relu", input_shape=(3,)),
    tf.keras.layers.Dense(8, activation="relu"),
    tf.keras.layers.Dense(1, activation="sigmoid")  # Output: Probability of success
])

model.compile(optimizer="adam", loss="binary_crossentropy", metrics=["accuracy"])

# ✅ Train Model
model.fit(X, y, epochs=50, batch_size=2, verbose=1)
#above i have used batch_size for giving the model 2 samples so it is like giving mini batches for training
# if we don't use it, for larger datasets the generalization won't be effective, and also if all of samples 
#are provided at once it consumes lots of RAM so slowing down the training,
#also mini batches add a bit of randomness in the datasets.
#on working with all sample in one go it might not be effective becoz it updates weights by seeing the whole data set 
#while with mini batches it learns more gradually 

# ✅ Save Model
model.save("transaction_model.keras")
print("✅ AI Model Trained and Saved!")




