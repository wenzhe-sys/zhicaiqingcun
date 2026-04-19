import requests
import json

# 设置请求参数
url = "http://localhost:8001/api/optimize"
params = {
    "instance_id": "r1",
    "use_dqn": True,
    "max_iter": 5,
    "verbose": False
}

# 发送POST请求
try:
    print("开始发送优化请求...")
    response = requests.post(url, params=params, timeout=300)  # 设置5分钟超时
    print(f"请求状态码: {response.status_code}")
    print(f"响应内容: {json.dumps(response.json(), indent=2, ensure_ascii=False)}")
except Exception as e:
    print(f"请求失败: {str(e)}")
    import traceback
    traceback.print_exc()