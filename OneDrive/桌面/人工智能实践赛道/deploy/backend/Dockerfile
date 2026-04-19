# 后端服务Dockerfile
FROM python:3.10-slim

WORKDIR /app

# 安装系统依赖
RUN apt-get update && apt-get install -y \
    gcc \
    g++ \
    && rm -rf /var/lib/apt/lists/*

# 复制Python依赖文件
COPY mountain_pv_optimization/requirements.txt ./
RUN pip install --no-cache-dir -r requirements.txt

# 复制后端代码
COPY mountain_pv_optimization/ ./

# 创建必要的目录
RUN mkdir -p data/results/module1 data/results/module2 data/results/module3 \
    outputs/visualizations \
    data/processed/PV/public/easy \
    data/processed/PV/public/medium \
    data/processed/PV/public/hard \
    data/processed/PV/public/extended

# 暴露端口
EXPOSE 8003

# 启动命令
CMD ["python", "api/server.py"]
