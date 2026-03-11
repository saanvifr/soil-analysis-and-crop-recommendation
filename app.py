from flask import Flask, request, render_template, redirect, url_for, flash
from flask_sqlalchemy import SQLAlchemy
from flask_login import LoginManager, UserMixin, login_user, logout_user, login_required, current_user
from flask_bcrypt import Bcrypt
import pickle
import numpy as np
import os

# --- App Initialization ---
app = Flask(__name__)
app.config['SECRET_KEY'] = 'a_very_secret_key_change_this_12345'

# --- Database Setup ---
basedir = os.path.abspath(os.path.dirname(__file__))

# !!! REMEMBER TO PUT YOUR MYSQL PASSWORD HERE !!!
app.config['SQLALCHEMY_DATABASE_URI'] = 'mysql+pymysql://root:saanvi@localhost/crop_project_db'
app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False

db = SQLAlchemy(app)
bcrypt = Bcrypt(app)

# --- Login Manager Setup ---
login_manager = LoginManager()
login_manager.init_app(app)
login_manager.login_view = 'login' 
login_manager.login_message_category = 'info' 

# --- Database Models (The Tables) ---

# *********************************
# * CHANGED: Added 'name' column
# *********************************
class User(db.Model, UserMixin):
    id = db.Column(db.Integer, primary_key=True)
    name = db.Column(db.String(100), nullable=True) # <-- NEW COLUMN
    email = db.Column(db.String(120), unique=True, nullable=False)
    password = db.Column(db.String(60), nullable=False)
    analyses = db.relationship('Analysis', backref='author', lazy=True)

class Analysis(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    n = db.Column(db.Float, nullable=False)
    p = db.Column(db.Float, nullable=False)
    k = db.Column(db.Float, nullable=False)
    temperature = db.Column(db.Float, nullable=False)
    humidity = db.Column(db.Float, nullable=False)
    ph = db.Column(db.Float, nullable=False)
    rainfall = db.Column(db.Float, nullable=False)
    result = db.Column(db.String(100), nullable=False)
    user_id = db.Column(db.Integer, db.ForeignKey('user.id'), nullable=False)

# This command creates the tables in your MySQL database
with app.app_context():
    db.create_all()

@login_manager.user_loader
def load_user(user_id):
    return User.query.get(int(user_id))

# --- ML Model Loading ---
try:
    model = pickle.load(open('crop_model.pkl', 'rb'))
except Exception as e:
    print(f"Error loading model: {e}")
    model = None

# --- Routes (Pages) ---
@app.route('/')
def home():
    return render_template('index.html', active_section='home')

# *********************************
# * CHANGED: Updated 'signup' route
# *********************************
@app.route('/signup', methods=['GET', 'POST'])
def signup():
    if current_user.is_authenticated:
        return redirect(url_for('home'))
        
    if request.method == 'POST':
        email = request.form.get('signupEmail')
        password = request.form.get('signupPassword')
        
        # --- NEW: Get name from form ---
        firstName = request.form.get('firstName')
        lastName = request.form.get('lastName')
        full_name = f"{firstName} {lastName}"
        # --- End of new code ---
        
        user = User.query.filter_by(email=email).first()
        if user:
            flash('Email already exists. Please log in.', 'danger')
            return redirect(url_for('login'))
            
        hashed_password = bcrypt.generate_password_hash(password).decode('utf-8')
        
        # --- NEW: Add 'name' to the new user ---
        new_user = User(email=email, password=hashed_password, name=full_name)
        
        db.session.add(new_user)
        db.session.commit()
        
        flash('Your account has been created! You can now log in.', 'success')
        return redirect(url_for('login'))
        
    return render_template('index.html', active_section='signup')

@app.route('/login', methods=['GET', 'POST'])
def login():
    if current_user.is_authenticated:
        return redirect(url_for('home'))
        
    if request.method == 'POST':
        email = request.form.get('loginEmail')
        password = request.form.get('loginPassword')
        
        user = User.query.filter_by(email=email).first()
        
        if user and bcrypt.check_password_hash(user.password, password):
            login_user(user)
            # --- NEW: Use user.name in the flash message ---
            flash(f'Welcome back, {user.name}!', 'success')
            return redirect(url_for('dashboard')) 
        else:
            flash('Login unsuccessful. Please check email and password.', 'danger')
            
    return render_template('index.html', active_section='login')

@app.route('/logout')
@login_required
def logout():
    logout_user()
    flash('You have been logged out.', 'info')
    return redirect(url_for('home'))

@app.route('/analysis', methods=['GET', 'POST'])
@login_required 
def analysis():
    if request.method == 'POST':
        if model is None:
            flash("Model not loaded.", 'danger')
            return render_template('index.html', active_section='analysis')
        try:
            n = float(request.form['n'])
            p = float(request.form['p'])
            k = float(request.form['k'])
            temperature = float(request.form['temperature'])
            humidity = float(request.form['humidity'])
            ph = float(request.form['ph'])
            rainfall = float(request.form['rainfall'])

            data = np.array([[n, p, k, temperature, humidity, ph, rainfall]])

            prediction = model.predict(data)
            output = prediction[0]
            
            new_analysis = Analysis(
                n=n, p=p, k=k, 
                temperature=temperature, humidity=humidity, ph=ph, rainfall=rainfall,
                result=output,
                author=current_user
            )
            db.session.add(new_analysis)
            db.session.commit()
            
            flash('Analysis complete and saved to your dashboard!', 'success')
            return redirect(url_for('dashboard'))

        except Exception as e:
            flash(f"Error in prediction: {e}", 'danger')
            
    return render_template('index.html', active_section='analysis')

@app.route('/dashboard')
@login_required 
def dashboard():
    user_analyses = Analysis.query.filter_by(user_id=current_user.id).order_by(Analysis.id.desc()).all()
    
    return render_template(
        'index.html', 
        active_section='user-dashboard',
        analyses=user_analyses
    )

if __name__ == "__main__":
    app.run(debug=True)
    