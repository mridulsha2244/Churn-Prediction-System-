-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- ==========================================
-- 1. User Management
-- ==========================================
CREATE TYPE user_role AS ENUM ('ADMIN', 'DATA_SCIENTIST', 'MARKETING', 'CSM');

CREATE TABLE users (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    username VARCHAR(50) NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    role user_role NOT NULL,
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_users_email ON users(email);

-- Insert a default admin user (password: admin123, hash generated for bcrypt)
INSERT INTO users (username, email, password_hash, role) 
VALUES ('admin', 'admin@churn.com', '$2b$12$EixZaYVK1fsbw1ZfbX3OXePaWxn96p36WQoeG6Lruj3vjPGga31lW', 'ADMIN');

-- ==========================================
-- 2. Customer Records (IBM Telco Structure)
-- ==========================================
CREATE TYPE contract_enum AS ENUM ('Month-to-month', 'One year', 'Two year');
CREATE TYPE internet_enum AS ENUM ('DSL', 'Fiber optic', 'No');
CREATE TYPE payment_enum AS ENUM ('Electronic check', 'Mailed check', 'Bank transfer (automatic)', 'Credit card (automatic)');

CREATE TABLE customers (
    id VARCHAR(50) PRIMARY KEY,
    gender VARCHAR(10) CHECK (gender IN ('Male', 'Female')),
    senior_citizen BOOLEAN NOT NULL DEFAULT FALSE,
    partner BOOLEAN NOT NULL DEFAULT FALSE,
    dependents BOOLEAN NOT NULL DEFAULT FALSE,
    tenure_months INTEGER NOT NULL CHECK (tenure_months >= 0),
    phone_service BOOLEAN NOT NULL DEFAULT TRUE,
    multiple_lines VARCHAR(20),
    internet_service_type internet_enum NOT NULL,
    online_security VARCHAR(20),
    online_backup VARCHAR(20),
    device_protection VARCHAR(20),
    tech_support VARCHAR(20),
    streaming_tv VARCHAR(20),
    streaming_movies VARCHAR(20),
    contract_type contract_enum NOT NULL,
    paperless_billing BOOLEAN NOT NULL DEFAULT FALSE,
    payment_method payment_enum NOT NULL,
    monthly_charges NUMERIC(10, 2) NOT NULL,
    total_charges NUMERIC(10, 2),
    current_churn_status BOOLEAN,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_customers_contract ON customers(contract_type);
CREATE INDEX idx_customers_churn_status ON customers(current_churn_status);

-- ==========================================
-- 3. Prediction History
-- ==========================================
CREATE TYPE risk_level AS ENUM ('LOW', 'MEDIUM', 'HIGH');

CREATE TABLE predictions (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    customer_id VARCHAR(50) NOT NULL REFERENCES customers(id) ON DELETE CASCADE,
    model_version VARCHAR(50) NOT NULL,
    churn_probability NUMERIC(5, 4) NOT NULL CHECK (churn_probability >= 0 AND churn_probability <= 1),
    risk_tier risk_level NOT NULL,
    shap_values JSONB, 
    prediction_date TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_predictions_customer_id ON predictions(customer_id);
CREATE INDEX idx_predictions_risk_tier ON predictions(risk_tier);
CREATE INDEX idx_predictions_date ON predictions(prediction_date);

-- ==========================================
-- 5. Retention Strategies & Actions
-- ==========================================
CREATE TABLE retention_strategies (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name VARCHAR(100) NOT NULL,
    description TEXT,
    cost_estimate NUMERIC(10, 2) DEFAULT 0.00,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

INSERT INTO retention_strategies (name, description, cost_estimate) VALUES
('Discount Offer', 'Offer 10% discount for 6 months', 50.00),
('Annual Plan Upgrade', 'Offer a free month for upgrading to an annual plan', 100.00),
('Loyalty Program', 'Enroll in premium loyalty rewards', 20.00),
('Customer Success Call', 'Have a dedicated account manager reach out', 0.00);

CREATE TYPE action_status AS ENUM ('PROPOSED', 'IN_PROGRESS', 'SUCCESSFUL', 'FAILED', 'REJECTED');

CREATE TABLE customer_retention_actions (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    customer_id VARCHAR(50) NOT NULL REFERENCES customers(id) ON DELETE CASCADE,
    strategy_id UUID NOT NULL REFERENCES retention_strategies(id),
    assigned_to UUID REFERENCES users(id) ON DELETE SET NULL,
    status action_status DEFAULT 'PROPOSED',
    notes TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);
