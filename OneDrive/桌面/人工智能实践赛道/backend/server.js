const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');

// 内存数据库
let users = [
  { id: 1, username: 'admin', email: 'admin@example.com', password: 'admin123' },
  { id: 2, username: 'user', email: 'user@example.com', password: 'user123' }
];
let projects = [];
let currentId = 3;

dotenv.config();

const app = express();

// 中间件
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// 认证路由
app.post('/api/auth/register', (req, res) => {
  const { username, email, password } = req.body;
  const user = {
    id: currentId++,
    username,
    email,
    password,
  };
  users.push(user);
  res.status(201).json({
    status: 'success',
    data: user,
  });
});

app.post('/api/auth/login', (req, res) => {
  const { email, password } = req.body;
  const user = users.find(u => u.email === email && u.password === password);
  if (user) {
    res.status(200).json({
      status: 'success',
      data: {
        user,
        token: 'mock-token-' + user.id,
      },
    });
  } else {
    res.status(401).json({
      status: 'error',
      message: 'Invalid credentials',
    });
  }
});

// 项目路由
app.get('/api/projects', (req, res) => {
  res.status(200).json({
    status: 'success',
    data: projects,
  });
});

app.post('/api/projects', (req, res) => {
  const project = {
    id: currentId++,
    ...req.body,
  };
  projects.push(project);
  res.status(201).json({
    status: 'success',
    data: project,
  });
});

app.get('/api/projects/:id', (req, res) => {
  const project = projects.find(p => p.id === parseInt(req.params.id));
  if (project) {
    res.status(200).json({
      status: 'success',
      data: project,
    });
  } else {
    res.status(404).json({
      status: 'error',
      message: 'Project not found',
    });
  }
});

app.put('/api/projects/:id', (req, res) => {
  const index = projects.findIndex(p => p.id === parseInt(req.params.id));
  if (index !== -1) {
    projects[index] = {
      ...projects[index],
      ...req.body,
    };
    res.status(200).json({
      status: 'success',
      data: projects[index],
    });
  } else {
    res.status(404).json({
      status: 'error',
      message: 'Project not found',
    });
  }
});

app.delete('/api/projects/:id', (req, res) => {
  const index = projects.findIndex(p => p.id === parseInt(req.params.id));
  if (index !== -1) {
    projects.splice(index, 1);
    res.status(200).json({
      status: 'success',
      message: 'Project deleted',
    });
  } else {
    res.status(404).json({
      status: 'error',
      message: 'Project not found',
    });
  }
});

// 健康检查
app.get('/api/health', (req, res) => {
  res.status(200).json({
    status: 'success',
    message: 'Server is running',
    database: 'Memory DB',
    users: users.length,
    projects: projects.length,
  });
});

// 404处理
app.use('*', (req, res) => {
  res.status(404).json({
    status: 'error',
    message: 'Route not found',
  });
});

// 错误处理中间件
app.use((err, req, res, next) => {
  res.status(500).json({
    status: 'error',
    message: err.message,
  });
});

// 启动服务器
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
  console.log('Using memory database for development');
});

module.exports = app;