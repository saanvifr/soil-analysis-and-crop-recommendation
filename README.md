## Project Preview

![Soil Analysis Poster](soil.png)
# 🌱 Soil Analysis and Crop Recommendation System

![Python](https://img.shields.io/badge/Python-3.10-blue?logo=python)
![Machine Learning](https://img.shields.io/badge/Machine%20Learning-Scikit--Learn-orange?logo=scikitlearn)
![Pandas](https://img.shields.io/badge/Data%20Processing-Pandas-150458?logo=pandas)
![NumPy](https://img.shields.io/badge/Numerical%20Computing-NumPy-013243?logo=numpy)
![License](https://img.shields.io/badge/License-MIT-green)

A **Machine Learning based system** that analyzes soil parameters and recommends the most suitable crops for cultivation.

This project helps **farmers, researchers, and agricultural planners** make **data-driven crop selection decisions** using soil nutrients and environmental factors.

---

# 📌 Table of Contents

- Overview  
- Problem Statement  
- Features  
- Tech Stack  
- Dataset  
- Machine Learning Workflow  
- Project Structure  
- Installation Guide  
- Running the Project (Step by Step)  
- Example Prediction  
- Future Improvements  
- Applications  
- Author  
- License  

---

# 🌍 Overview

Agricultural productivity strongly depends on soil composition and environmental conditions.

Choosing the wrong crop for a particular soil type can lead to:

- Low crop yield
- Soil degradation
- Economic losses

This project uses **Machine Learning** to analyze soil parameters and recommend the **best crop to grow**.

The model studies the following parameters:

- Nitrogen (N)
- Phosphorus (P)
- Potassium (K)
- Temperature
- Humidity
- Soil pH
- Rainfall

Based on these inputs, the model predicts the **most suitable crop**.

---

# ❗ Problem Statement

Farmers often choose crops based on **experience or tradition**, which may not always match the soil conditions.

This project solves that problem by creating a **data-driven recommendation system** using machine learning.

---

# ✨ Features

✔ Soil data preprocessing and cleaning  
✔ Feature engineering and normalization  
✔ Machine learning based crop prediction  
✔ Model evaluation using cross validation  
✔ Data-driven crop recommendation  
✔ Easy-to-run Python project  
✔ Scalable ML pipeline  

---

# 🛠 Tech Stack

## Programming Language
- Python

## Libraries Used
- Scikit-learn
- Pandas
- NumPy
- Matplotlib

## Tools
- Visual Studio Code
- Git
- GitHub

---

# 📊 Dataset

The dataset contains soil and environmental parameters used to train the machine learning model.

### Input Features

| Feature | Description |
|------|-------------|
| Nitrogen | Amount of nitrogen in soil |
| Phosphorus | Amount of phosphorus in soil |
| Potassium | Amount of potassium in soil |
| Temperature | Average environmental temperature |
| Humidity | Air humidity |
| pH | Soil acidity level |
| Rainfall | Rainfall in the region |

### Output

- Recommended crop type

---

# ⚙️ Machine Learning Workflow

The project follows a standard machine learning pipeline:

1️⃣ Data Collection  
2️⃣ Data Cleaning  
3️⃣ Feature Engineering  
4️⃣ Train-Test Split  
5️⃣ Model Training  
6️⃣ Model Evaluation  
7️⃣ Crop Prediction  

---

# 🤖 Machine Learning Models Used

The following algorithms were tested:

- Decision Tree Classifier
- Random Forest Classifier
- K-Nearest Neighbors
- Logistic Regression

The **Random Forest algorithm produced the best results**.

---

# 📈 Model Performance

After preprocessing and tuning:

- Accuracy: **~90%**
- Dataset Size: **10,000+ samples**

Evaluation metrics used:

- Accuracy Score
- Confusion Matrix
- Cross Validation

---

# 📂 Project Structure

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
│
└── README.md
```

---

# 💻 Installation Guide

Follow these steps to run the project on your computer.

---

## Step 1 — Install Python

Download Python from:

https://www.python.org/downloads/

After installation check:

```
python --version
```

---

## Step 2 — Install Git

Download Git:

https://git-scm.com/downloads

Check installation:

```
git --version
```

---

## Step 3 — Clone the Repository

Open **terminal or command prompt** and run:

```
git clone https://github.com/Satyamsin004/soil-analysis-and-crop-recommendation
```

---

## Step 4 — Open Project in VS Code

Open **Visual Studio Code**

Click:

```
File → Open Folder
```

Select:

```
soil-analysis-and-crop-recommendation
```

---

## Step 5 — Install Required Libraries

Open terminal inside VS Code and run:

```
pip install -r requirements.txt
```

This installs:

- pandas
- numpy
- scikit-learn
- matplotlib

---

# ▶️ Running the Project

Inside the VS Code terminal run:

```
python crop_prediction.py
```

The program will:

1️⃣ Load the dataset  
2️⃣ Train the machine learning model  
3️⃣ Predict the recommended crop  

---

# 🧪 Example Prediction

Example input:

```
Nitrogen = 90
Phosphorus = 42
Potassium = 43
Temperature = 20
Humidity = 80
pH = 6.5
Rainfall = 200
```

Model output:

```
Recommended Crop: Rice
```

---

# 🚀 Future Improvements

Possible improvements for the project:

- Deploy the model as a web application
- Integrate IoT soil sensors
- Create a mobile application for farmers
- Improve prediction accuracy using deep learning
- Add location-based crop recommendations

---

# 🌾 Applications

This project can be used for:

- Smart agriculture systems
- Precision farming
- Agricultural advisory systems
- Crop planning tools
- Farm decision support systems

---

# 👨‍💻 Author

**Satyam Kumar**

Computer Science and Design Engineering  
Atria Institute of Technology

GitHub  
https://github.com/Satyamsin004

LinkedIn  
https://www.linkedin.com/in/satyam-kumar-020283248

---

# 📜 License

This project is open source and available under the **MIT License**.
