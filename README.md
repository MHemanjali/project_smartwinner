project:
  name: SmartWinnr Admin Dashboard
  stack: MEAN (MongoDB, Express.js, Angular, Node.js)

features:
  - Login Authentication (JWT)
  - Dashboard Analytics with Charts
  - Users Management Table
  - Role-Based Access
  - Responsive UI Design

tech_stack:
  frontend: Angular 17 + SCSS
  backend: Node.js + Express.js
  database: MongoDB + Mongoose
  charts: Chart.js (CDN)

setup:
  backend:
    steps:
      - cd backend
      - npm install
    env_file:
      MONGO_URI: "mongodb://127.0.0.1:27017/smartwinnerDB"
      JWT_SECRET: "smartwinner_secret_key"
      PORT: 5000
    run: node server.js
    url: http://localhost:5000

  frontend:
    steps:
      - cd frontend/admin-dashboard
      - npm install
      - ng serve --open
    url: http://localhost:4200

database_seed:
  users:
    - name: Admin
      email: admin@demo.com
      role: admin
      status: active
      password: "123456"
    - name: Riya
      email: riya@mail.com
      role: user
      status: active
    - name: Sam
      email: sam@mail.com
      role: user
      status: active
    - name: Manoj
      email: manoj@mail.com
      role: user
      status: inactive

api_endpoints:
  auth:
    POST: "/api/auth/login"
  users:
    GET: "/api/users"
  analytics:
    GET: "/api/analytics/stats"

angular_auth_snippet: |
  login(email,password) {
    return this.http.post<any>(this.api,{email,password}).pipe(
      tap(res=>{
        localStorage.setItem("token",res.token);
        localStorage.setItem("role",res.user.role);
      })
    );
  }

chart_integration:
  add_to_index_html: "<script src='https://cdn.jsdelivr.net/npm/chart.js'></script>"
  dashboard_logic: |
    createCharts(){
      new Chart("userChart",{
        type:"bar",
        data:{ labels:['Active Users','New Users'], datasets:[{data:[this.stats.activeUsers,this.stats.newUsers]}] }
      });
      new Chart("salesChart",{
        type:"line",
        data:{ labels:['Sales'], datasets:[{data:[this.stats.sales]}] }
      });
    }

folder_structure:
  backend:
    - server.js
    - routes/
    - models/
    - .env
  frontend:
    - src/pages/dashboard/
    - src/pages/users/
    - src/layout/main-layout/
    - index.html

final_status:
  login_flow: "Working ✔"
  charts: "Working ✔"
  mongodb: "Connected ✔"
  ui: "Responsive ✔"
  submission_ready: "YES"

developer:
  name: "Muddaluru Hemanjali"
  assignment: "SmartWinnr 2025"
