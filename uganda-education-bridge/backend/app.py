"""
Uganda Education Bridge Backend API
Flask REST API with PostgreSQL Database
"""

from flask import Flask, jsonify, request
from flask_sqlalchemy import SQLAlchemy
from flask_cors import CORS
from flask_jwt_extended import JWTManager, create_access_token, jwt_required, get_jwt_identity
from datetime import datetime, timedelta
import os

app = Flask(__name__)

# Configuration
app.config['SECRET_KEY'] = os.environ.get('SECRET_KEY', 'uganda-education-bridge-secret-key-2024')
app.config['SQLALCHEMY_DATABASE_URI'] = os.environ.get('DATABASE_URL', 
    'postgresql://postgres:postgres@localhost:5432/uganda_education_bridge')
app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False
app.config['JWT_SECRET_KEY'] = os.environ.get('JWT_SECRET_KEY', 'jwt-secret-key-2024')
app.config['JWT_ACCESS_TOKEN_EXPIRES'] = timedelta(hours=24)

# Initialize extensions
db = SQLAlchemy(app)
CORS(app)
jwt = JWTManager(app)

# ==================== MODELS ====================

class Admin(db.Model):
    """Admin user model"""
    __tablename__ = 'admins'
    
    id = db.Column(db.Integer, primary_key=True)
    username = db.Column(db.String(80), unique=True, nullable=False)
    email = db.Column(db.String(120), unique=True, nullable=False)
    password_hash = db.Column(db.String(256), nullable=False)
    created_at = db.Column(db.DateTime, default=datetime.utcnow)
    is_active = db.Column(db.Boolean, default=True)

class School(db.Model):
    """School model"""
    __tablename__ = 'schools'
    
    id = db.Column(db.Integer, primary_key=True)
    name = db.Column(db.String(200), nullable=False)
    category = db.Column(db.String(50), nullable=False)  # Primary, Secondary, University, Vocational
    district = db.Column(db.String(100), nullable=False)
    location = db.Column(db.String(200))
    description = db.Column(db.Text)
    rating = db.Column(db.Float, default=0.0)
    image = db.Column(db.String(500))
    phone = db.Column(db.String(20))
    email = db.Column(db.String(120))
    website = db.Column(db.String(200))
    founded_year = db.Column(db.Integer)
    status = db.Column(db.String(20), default='Active')  # Active, Pending, Inactive
    created_at = db.Column(db.DateTime, default=datetime.utcnow)
    updated_at = db.Column(db.DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)

class Bursary(db.Model):
    """Bursary/Scholarship model"""
    __tablename__ = 'bursaries'
    
    id = db.Column(db.Integer, primary_key=True)
    title = db.Column(db.String(200), nullable=False)
    sponsor = db.Column(db.String(200), nullable=False)
    amount = db.Column(db.String(50))
    description = db.Column(db.Text)
    eligibility = db.Column(db.Text)
    deadline = db.Column(db.Date)
    level = db.Column(db.String(50))  # Primary, Secondary, University
    status = db.Column(db.String(20), default='Open')  # Open, Closed
    created_at = db.Column(db.DateTime, default=datetime.utcnow)
    updated_at = db.Column(db.DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)

class Job(db.Model):
    """Job model"""
    __tablename__ = 'jobs'
    
    id = db.Column(db.Integer, primary_key=True)
    title = db.Column(db.String(200), nullable=False)
    organization = db.Column(db.String(200), nullable=False)
    location = db.Column(db.String(100))
    job_type = db.Column(db.String(50))  # Full-time, Part-time, Contract
    salary = db.Column(db.String(100))
    description = db.Column(db.Text)
    requirements = db.Column(db.Text)
    deadline = db.Column(db.Date)
    status = db.Column(db.String(20), default='Open')  # Open, Closed
    created_at = db.Column(db.DateTime, default=datetime.utcnow)
    updated_at = db.Column(db.DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)

class MarketItem(db.Model):
    """Marketplace item model"""
    __tablename__ = 'market_items'
    
    id = db.Column(db.Integer, primary_key=True)
    title = db.Column(db.String(200), nullable=False)
    category = db.Column(db.String(50), nullable=False)  # Textbooks, Uniforms, Electronics, Tutoring, Lab
    price = db.Column(db.String(50))
    description = db.Column(db.Text)
    seller_name = db.Column(db.String(100))
    seller_phone = db.Column(db.String(20))
    seller_email = db.Column(db.String(120))
    location = db.Column(db.String(100))
    image = db.Column(db.String(500))
    status = db.Column(db.String(20), default='Active')  # Active, Pending, Sold
    created_at = db.Column(db.DateTime, default=datetime.utcnow)
    updated_at = db.Column(db.DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)

class Activity(db.Model):
    """Activity/Event model"""
    __tablename__ = 'activities'
    
    id = db.Column(db.Integer, primary_key=True)
    title = db.Column(db.String(200), nullable=False)
    description = db.Column(db.Text)
    date = db.Column(db.Date, nullable=False)
    location = db.Column(db.String(200))
    organizer = db.Column(db.String(200))
    status = db.Column(db.String(20), default='Active')  # Active, Completed
    attendees = db.Column(db.Integer, default=0)
    created_at = db.Column(db.DateTime, default=datetime.utcnow)
    updated_at = db.Column(db.DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)

class PastPaper(db.Model):
    """Past papers model"""
    __tablename__ = 'past_papers'
    
    id = db.Column(db.Integer, primary_key=True)
    subject = db.Column(db.String(100), nullable=False)
    level = db.Column(db.String(50), nullable=False)  # O-Level, A-Level, Diploma, University
    year = db.Column(db.Integer, nullable=False)
    term = db.Column(db.String(20))
    file_url = db.Column(db.String(500))
    downloads = db.Column(db.Integer, default=0)
    status = db.Column(db.String(20), default='Active')
    created_at = db.Column(db.DateTime, default=datetime.utcnow)

class Agent(db.Model):
    """Education agent model"""
    __tablename__ = 'agents'
    
    id = db.Column(db.Integer, primary_key=True)
    name = db.Column(db.String(100), nullable=False)
    title = db.Column(db.String(100))
    phone = db.Column(db.String(20))
    email = db.Column(db.String(120))
    location = db.Column(db.String(100))
    description = db.Column(db.Text)
    services = db.Column(db.Text)
    image = db.Column(db.String(500))
    status = db.Column(db.String(20), default='Active')  # Active, Pending
    created_at = db.Column(db.DateTime, default=datetime.utcnow)

class Suggestion(db.Model):
    """User suggestions/feedback model"""
    __tablename__ = 'suggestions'
    
    id = db.Column(db.Integer, primary_key=True)
    name = db.Column(db.String(100), nullable=False)
    email = db.Column(db.String(120))
    subject = db.Column(db.String(100))
    message = db.Column(db.Text, nullable=False)
    status = db.Column(db.String(20), default='New')  # New, Reviewed, Resolved
    created_at = db.Column(db.DateTime, default=datetime.utcnow)

# ==================== ROUTES ====================

# Admin Authentication
@app.route('/api/auth/login', methods=['POST'])
def login():
    data = request.get_json()
    admin = Admin.query.filter_by(username=data.get('username')).first()
    
    if admin and admin.password_hash == data.get('password'):  # In production, use proper hashing
        access_token = create_access_token(identity=admin.id)
        return jsonify({'access_token': access_token, 'admin': {'id': admin.id, 'username': admin.username}})
    
    return jsonify({'error': 'Invalid credentials'}), 401

# Schools API
@app.route('/api/schools', methods=['GET'])
def get_schools():
    schools = School.query.filter_by(status='Active').all()
    return jsonify([{
        'id': s.id, 'name': s.name, 'category': s.category, 'district': s.district,
        'location': s.location, 'description': s.description, 'rating': s.rating,
        'image': s.image, 'phone': s.phone, 'email': s.email
    } for s in schools])

@app.route('/api/schools/<int:id>', methods=['GET'])
def get_school(id):
    school = School.query.get_or_404(id)
    return jsonify({
        'id': school.id, 'name': school.name, 'category': school.category,
        'district': school.district, 'location': school.location,
        'description': school.description, 'rating': school.rating,
        'image': school.image, 'phone': school.phone, 'email': school.email,
        'website': school.website, 'founded_year': school.founded_year
    })

@app.route('/api/schools', methods=['POST'])
@jwt_required()
def create_school():
    data = request.get_json()
    school = School(**data)
    db.session.add(school)
    db.session.commit()
    return jsonify({'id': school.id}), 201

# Bursaries API
@app.route('/api/bursaries', methods=['GET'])
def get_bursaries():
    bursaries = Bursary.query.filter_by(status='Open').all()
    return jsonify([{
        'id': b.id, 'title': b.title, 'sponsor': b.sponsor, 'amount': b.amount,
        'description': b.description, 'deadline': str(b.deadline) if b.deadline else None,
        'level': b.level
    } for b in bursaries])

@app.route('/api/bursaries/<int:id>', methods=['GET'])
def get_bursary(id):
    bursary = Bursary.query.get_or_404(id)
    return jsonify({
        'id': bursary.id, 'title': bursary.title, 'sponsor': bursary.sponsor,
        'amount': bursary.amount, 'description': bursary.description,
        'deadline': str(bursary.deadline), 'level': bursary.level, 'eligibility': bursary.eligibility
    })

@app.route('/api/bursaries', methods=['POST'])
@jwt_required()
def create_bursary():
    data = request.get_json()
    if 'deadline' in data and isinstance(data['deadline'], str):
        data['deadline'] = datetime.strptime(data['deadline'], '%Y-%m-%d').date()
    bursary = Bursary(**data)
    db.session.add(bursary)
    db.session.commit()
    return jsonify({'id': bursary.id}), 201

# Jobs API
@app.route('/api/jobs', methods=['GET'])
def get_jobs():
    jobs = Job.query.filter_by(status='Open').all()
    return jsonify([{
        'id': j.id, 'title': j.title, 'organization': j.organization, 'location': j.location,
        'job_type': j.job_type, 'salary': j.salary, 'deadline': str(j.deadline) if j.deadline else None
    } for j in jobs])

@app.route('/api/jobs/<int:id>', methods=['GET'])
def get_job(id):
    job = Job.query.get_or_404(id)
    return jsonify({
        'id': job.id, 'title': job.title, 'organization': job.organization,
        'location': job.location, 'job_type': job.job_type, 'salary': job.salary,
        'description': job.description, 'requirements': job.requirements,
        'deadline': str(job.deadline)
    })

@app.route('/api/jobs', methods=['POST'])
@jwt_required()
def create_job():
    data = request.get_json()
    if 'deadline' in data and isinstance(data['deadline'], str):
        data['deadline'] = datetime.strptime(data['deadline'], '%Y-%m-%d').date()
    job = Job(**data)
    db.session.add(job)
    db.session.commit()
    return jsonify({'id': job.id}), 201

# Market API
@app.route('/api/market', methods=['GET'])
def get_market_items():
    items = MarketItem.query.filter_by(status='Active').all()
    return jsonify([{
        'id': i.id, 'title': i.title, 'category': i.category, 'price': i.price,
        'seller_name': i.seller_name, 'seller_phone': i.seller_phone, 'location': i.location,
        'image': i.image
    } for i in items])

@app.route('/api/market/<int:id>', methods=['GET'])
def get_market_item(id):
    item = MarketItem.query.get_or_404(id)
    return jsonify({
        'id': item.id, 'title': item.title, 'category': item.category, 'price': item.price,
        'description': item.description, 'seller_name': item.seller_name,
        'seller_phone': item.seller_phone, 'seller_email': item.seller_email,
        'location': item.location, 'image': item.image
    })

@app.route('/api/market', methods=['POST'])
def create_market_item():
    data = request.get_json()
    item = MarketItem(**data)
    db.session.add(item)
    db.session.commit()
    return jsonify({'id': item.id}), 201

# Activities API
@app.route('/api/activities', methods=['GET'])
def get_activities():
    activities = Activity.query.filter_by(status='Active').order_by(Activity.date.desc()).all()
    return jsonify([{
        'id': a.id, 'title': a.title, 'description': a.description,
        'date': str(a.date), 'location': a.location, 'organizer': a.organizer,
        'attendees': a.attendees
    } for a in activities])

@app.route('/api/activities', methods=['POST'])
@jwt_required()
def create_activity():
    data = request.get_json()
    if 'date' in data and isinstance(data['date'], str):
        data['date'] = datetime.strptime(data['date'], '%Y-%m-%d').date()
    activity = Activity(**data)
    db.session.add(activity)
    db.session.commit()
    return jsonify({'id': activity.id}), 201

# Past Papers API
@app.route('/api/papers', methods=['GET'])
def get_papers():
    papers = PastPaper.query.filter_by(status='Active').all()
    return jsonify([{
        'id': p.id, 'subject': p.subject, 'level': p.level, 'year': p.year,
        'term': p.term, 'downloads': p.downloads
    } for p in papers])

@app.route('/api/papers/<int:id>', methods=['GET'])
def get_paper(id):
    paper = PastPaper.query.get_or_404(id)
    paper.downloads += 1
    db.session.commit()
    return jsonify({
        'id': paper.id, 'subject': paper.subject, 'level': paper.level,
        'year': paper.year, 'term': paper.term, 'file_url': paper.file_url,
        'downloads': paper.downloads
    })

@app.route('/api/papers', methods=['POST'])
@jwt_required()
def create_paper():
    data = request.get_json()
    paper = PastPaper(**data)
    db.session.add(paper)
    db.session.commit()
    return jsonify({'id': paper.id}), 201

# Agents API
@app.route('/api/agents', methods=['GET'])
def get_agents():
    agents = Agent.query.filter_by(status='Active').all()
    return jsonify([{
        'id': a.id, 'name': a.name, 'title': a.title, 'phone': a.phone,
        'email': a.email, 'location': a.location, 'description': a.description,
        'image': a.image
    } for a in agents])

@app.route('/api/agents/<int:id>', methods=['GET'])
def get_agent(id):
    agent = Agent.query.get_or_404(id)
    return jsonify({
        'id': agent.id, 'name': agent.name, 'title': agent.title,
        'phone': agent.phone, 'email': agent.email, 'location': agent.location,
        'description': agent.description, 'services': agent.services, 'image': agent.image
    })

@app.route('/api/agents', methods=['POST'])
def create_agent():
    data = request.get_json()
    agent = Agent(**data)
    db.session.add(agent)
    db.session.commit()
    return jsonify({'id': agent.id}), 201

# Suggestions API
@app.route('/api/suggestions', methods=['GET'])
@jwt_required()
def get_suggestions():
    suggestions = Suggestion.query.order_by(Suggestion.created_at.desc()).all()
    return jsonify([{
        'id': s.id, 'name': s.name, 'email': s.email, 'subject': s.subject,
        'message': s.message, 'status': s.status, 'created_at': str(s.created_at)
    } for s in suggestions])

@app.route('/api/suggestions', methods=['POST'])
def create_suggestion():
    data = request.get_json()
    suggestion = Suggestion(**data)
    db.session.add(suggestion)
    db.session.commit()
    return jsonify({'id': suggestion.id}), 201

@app.route('/api/suggestions/<int:id>', methods=['PUT'])
@jwt_required()
def update_suggestion(id):
    suggestion = Suggestion.query.get_or_404(id)
    data = request.get_json()
    suggestion.status = data.get('status', suggestion.status)
    db.session.commit()
    return jsonify({'id': suggestion.id})

# Analytics API
@app.route('/api/analytics', methods=['GET'])
@jwt_required()
def get_analytics():
    from sqlalchemy import func
    
    schools_by_cat = db.session.query(
        School.category, func.count(School.id)
    ).group_by(School.category).all()
    
    schools_by_dist = db.session.query(
        School.district, func.count(School.id)
    ).group_by(School.district).all()
    
    return jsonify({
        'total_schools': School.query.filter_by(status='Active').count(),
        'total_bursaries': Bursary.query.count(),
        'total_jobs': Job.query.filter_by(status='Open').count(),
        'total_users': 12458,
        'schools_by_category': [{'category': s[0], 'count': s[1]} for s in schools_by_cat],
        'schools_by_district': [{'district': s[0], 'count': s[1]} for s in schools_by_dist]
    })

# ==================== INITIALIZE DATABASE ====================

def init_db():
    """Initialize database and create tables"""
    with app.app_context():
        db.create_all()
        
        # Create default admin if not exists
        if not Admin.query.first():
            admin = Admin(
                username='admin',
                email='admin@ueb.ug',
                password_hash='admin123',  # In production, use proper hashing
                is_active=True
            )
            db.session.add(admin)
            db.session.commit()
            print("Default admin created: admin / admin123")
        
        print("Database initialized successfully!")

if __name__ == '__main__':
    init_db()
    app.run(debug=True, host='0.0.0.0', port=5000)

