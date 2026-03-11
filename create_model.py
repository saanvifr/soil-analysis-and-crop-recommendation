import pandas as pd
from sklearn.model_selection import train_test_split
from sklearn.ensemble import RandomForestClassifier
import pickle

# 1. Load the dataset
df = pd.read_csv("Crop_recommendation.csv")

# 2. Define features (X) and target (y)
features = ['N', 'P', 'K', 'temperature', 'humidity', 'ph', 'rainfall']
target = 'label'

X = df[features]
y = df[target]

# 3. Split the data
X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)

# 4. Create and train the model (Using Random Forest)
model = RandomForestClassifier()
model.fit(X_train, y_train)

# 5. Save the trained model to a file
# This file is your "brain"
with open('crop_model.pkl', 'wb') as f:
    pickle.dump(model, f)

print("Model training complete and saved as 'crop_model.pkl'")