# 🌱 Soil Analysis & Crop Recommendation System

🚀 **Machine Learning-powered system to recommend the most suitable crops based on soil and environmental conditions**

---

## 📌 Overview

Selecting the right crop is critical for maximizing agricultural productivity. This project leverages **Machine Learning** to analyze soil nutrients and environmental factors, enabling **data-driven crop recommendations**.

It helps:

* 👨‍🌾 Farmers improve yield
* 🔬 Researchers analyze soil patterns
* 📊 Agricultural planners make informed decisions

---

## ❗ Problem Statement

Traditional farming decisions are often based on **experience or guesswork**, which may not align with actual soil conditions.

👉 This system solves that by using **ML models to recommend crops based on real data**.

---

## ✨ Key Features

* ✔ Data preprocessing & cleaning pipeline
* ✔ Feature engineering & normalization
* ✔ Multiple ML models comparison
* ✔ High-accuracy crop prediction (~90%)
* ✔ Scalable and modular ML workflow
* ✔ Simple CLI-based execution

---

## 🛠 Tech Stack

**Languages**

* Python

**Libraries**

* Scikit-learn
* Pandas
* NumPy
* Matplotlib

**Tools**

* VS Code
* Git & GitHub

---

## 📊 Dataset

The model is trained on **10,000+ samples** with the following features:

| Feature        | Description               |
| -------------- | ------------------------- |
| Nitrogen (N)   | Soil nitrogen content     |
| Phosphorus (P) | Soil phosphorus content   |
| Potassium (K)  | Soil potassium content    |
| Temperature    | Environmental temperature |
| Humidity       | Air humidity              |
| pH             | Soil acidity              |
| Rainfall       | Rainfall level            |

🎯 **Output:** Recommended crop

---

## ⚙️ ML Workflow

1. Data Collection
2. Data Cleaning
3. Feature Engineering
4. Train-Test Split
5. Model Training
6. Model Evaluation
7. Prediction

---

## 🤖 Models Evaluated

* Decision Tree
* Random Forest ✅ *(Best Performance)*
* K-Nearest Neighbors
* Logistic Regression

---

## 📈 Performance

* 🎯 Accuracy: **~90%**
* 📦 Dataset Size: **10K+ samples**

**Evaluation Metrics**

* Accuracy Score
* Confusion Matrix
* Cross Validation

---

## 📂 Project Structure

```
soil-analysis-and-crop-recommendation/
│
├── dataset/
│   └── soil_data.csv
│
├── src/
│   └── crop_prediction.py
│
├── requirements.txt
└── README.md
```

---

## 💻 Installation & Setup

### 1️⃣ Clone Repository

```bash
git clone https://github.com/Satyamsin004/soil-analysis-and-crop-recommendation
cd soil-analysis-and-crop-recommendation
```

### 2️⃣ Install Dependencies

```bash
pip install -r requirements.txt
```

---

## ▶️ Run the Project

```bash
python src/crop_prediction.py
```

---

## 🧪 Example

**Input:**

```
N = 90, P = 42, K = 43  
Temperature = 20°C  
Humidity = 80%  
pH = 6.5  
Rainfall = 200 mm  
```

**Output:**

```
Recommended Crop: Rice 🌾
```

---

## 🚀 Future Enhancements

* 🌐 Web app deployment (Flask/React)
* 📱 Mobile app for farmers
* 📡 IoT soil sensor integration
* 📍 Location-based recommendations
* 🧠 Deep Learning models for higher accuracy

---

## 🌾 Applications

* Smart Agriculture Systems
* Precision Farming
* Crop Planning Tools
* Decision Support Systems

---

## 👩‍💻 Author

**Saanvi Singh**
🔗 GitHub: https://github.com/saanvifr
🔗 LinkedIn: https://www.linkedin.com/in/saanvi-singh-9b4550324/

---

## 📜 License

This project is licensed under the **MIT License**.
