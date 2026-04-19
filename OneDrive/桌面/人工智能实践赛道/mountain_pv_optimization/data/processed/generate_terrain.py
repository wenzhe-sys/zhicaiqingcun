import json
import os
import math
import random
from pathlib import Path
from typing import Dict, List, Tuple, Any

class PerlinNoise:
    def __init__(self, seed=42):
        random.seed(seed)
        self.p = [i for i in range(256)]
        random.shuffle(self.p)
        self.p = self.p + self.p

    def fade(self, t):
        return t * t * t * (t * (t * 6 - 15) + 10)

    def lerp(self, t, a, b):
        return a + t * (b - a)

    def grad(self, hash, x, y):
        h = hash & 3
        u = x if h < 2 else y
        v = y if h < 2 else x
        return (u if (h & 1) == 0 else -u) + (v if (h & 2) == 0 else -v)

    def noise(self, x, y):
        X, Y = int(math.floor(x)) & 255, int(math.floor(y)) & 255
        x, y = math.floor(x), math.floor(y)
        xf, yf = x - math.floor(x), y - math.floor(y)
        u, v = self.fade(xf), self.fade(yf)

        aa = self.p[self.p[X] + Y]
        ab = self.p[self.p[X] + Y + 1]
        ba = self.p[self.p[X + 1] + Y]
        bb = self.p[self.p[X + 1] + Y + 1]

        x1 = self.lerp(u, self.grad(aa, xf, yf), self.grad(ba, xf - 1, yf))
        x2 = self.lerp(u, self.grad(ab, xf, yf - 1), self.grad(bb, xf - 1, yf - 1))
        return self.lerp(v, x1, x2)

def fbm(noise, x, y, octaves=4, persistence=0.5):
    total = 0
    amplitude = 1
    frequency = 1
    max_value = 0

    for _ in range(octaves):
        total += noise.noise(x * frequency, y * frequency) * amplitude
        max_value += amplitude
        amplitude *= persistence
        frequency *= 2

    return total / max_value

def compute_elevation_at(noise, ridge_noise, nx, ny, params, bowl_effect):
    main_noise = fbm(noise, nx, ny, octaves=4)
    ridge_n = abs(ridge_noise.noise(nx * 2, ny * 2))
    ridge = (1 - ridge_n) * params['ridge_factor']
    elev = params['elevation_base'] + main_noise * params['elevation_range'] + ridge * params['elevation_range'] * 0.3 + bowl_effect
    return elev

def generate_terrain_data(
    min_x: float,
    max_x: float,
    min_y: float,
    max_y: float,
    difficulty: str,
    terrain_type: str,
    panel_coords: List[Tuple[float, float]]
) -> Dict[str, Any]:
    grid_spacing = 8.5

    difficulty_params = {
        'easy': {'elevation_base': 400, 'elevation_range': 80, 'slope_range': (3, 18), 'noise_scale': 0.008, 'ridge_factor': 0.2},
        'medium': {'elevation_base': 500, 'elevation_range': 120, 'slope_range': (5, 25), 'noise_scale': 0.01, 'ridge_factor': 0.35},
        'hard': {'elevation_base': 600, 'elevation_range': 180, 'slope_range': (8, 32), 'noise_scale': 0.015, 'ridge_factor': 0.5},
        'extended': {'elevation_base': 550, 'elevation_range': 150, 'slope_range': (5, 28), 'noise_scale': 0.012, 'ridge_factor': 0.4}
    }

    params = difficulty_params.get(difficulty, difficulty_params['medium'])

    if 'steep' in terrain_type.lower() or '陡峭' in terrain_type:
        params['slope_range'] = (15, 35)
        params['elevation_range'] = max(params['elevation_range'], 150)
    elif 'gentle' in terrain_type.lower() or '平缓' in terrain_type:
        params['slope_range'] = (2, 12)
        params['elevation_range'] = min(params['elevation_range'], 60)
        params['ridge_factor'] = 0.1

    width = max_x - min_x
    height = max_y - min_y
    margin = 50

    grid_width = int((width + 2 * margin) / grid_spacing) + 1
    grid_height = int((height + 2 * margin) / grid_spacing) + 1

    noise = PerlinNoise(seed=hash(difficulty + terrain_type) % 10000)
    ridge_noise = PerlinNoise(seed=hash(terrain_type + difficulty) % 10000 + 1000)

    center_x = (min_x + max_x) / 2
    center_y = (min_y + max_y) / 2
    max_dist = math.sqrt(width**2 + height**2) / 2

    elevation_raw = []
    for i in range(grid_height):
        elev_row = []
        for j in range(grid_width):
            world_x = min_x - margin + j * grid_spacing
            world_y = min_y - margin + i * grid_spacing
            nx = world_x * params['noise_scale']
            ny = world_y * params['noise_scale']
            dist_from_center = math.sqrt((world_x - center_x)**2 + (world_y - center_y)**2)
            bowl_effect = (1 - dist_from_center / max_dist) * 40
            elev = compute_elevation_at(noise, ridge_noise, nx, ny, params, bowl_effect)
            elev_row.append(elev)
        elevation_raw.append(elev_row)

    elevation = []
    slope = []
    aspect = []
    solar_radiation = []

    for i in range(grid_height):
        elev_row = []
        slope_row = []
        aspect_row = []
        solar_row = []

        for j in range(grid_width):
            e = elevation_raw[i][j]

            if i == 0: elev_up = elevation_raw[i + 1][j] if i + 1 < grid_height else e
            else: elev_up = elevation_raw[i - 1][j]

            if i == grid_height - 1: elev_down = elevation_raw[i - 1][j] if i > 0 else e
            else: elev_down = elevation_raw[i + 1][j]

            if j == 0: elev_left = elevation_raw[i][j + 1] if j + 1 < grid_width else e
            else: elev_left = elevation_raw[i][j - 1]

            if j == grid_width - 1: elev_right = elevation_raw[i][j - 1] if j > 0 else e
            else: elev_right = elevation_raw[i][j + 1]

            dz_dx = (elev_right - elev_left) / (2 * grid_spacing) * 100
            dz_dy = (elev_up - elev_down) / (2 * grid_spacing) * 100

            slope_value = math.sqrt(dz_dx**2 + dz_dy**2)
            slope_value = math.degrees(math.atan(slope_value / 100))
            max_allowable = params['slope_range'][1] + 10
            slope_value = min(slope_value, max_allowable)

            if abs(dz_dx) < 0.0001 and abs(dz_dy) < 0.0001:
                aspect_value = 0
            else:
                aspect_rad = math.atan2(dz_dx, dz_dy)
                aspect_value = math.degrees(aspect_rad)
                if aspect_value < 0:
                    aspect_value += 360

            aspect_factor = 1.0
            if 135 <= aspect_value <= 225: aspect_factor = 1.0
            elif 45 <= aspect_value <= 135: aspect_factor = 0.85
            elif 225 <= aspect_value <= 315: aspect_factor = 0.85
            else: aspect_factor = 0.6

            slope_factor = math.cos(math.radians(min(slope_value, 35)))
            if slope_value > 15: slope_factor *= 0.9

            base_radiation = random.uniform(1200, 1500)
            radiation = base_radiation * aspect_factor * slope_factor
            radiation = max(radiation, 800)

            elev_row.append(round(e, 2))
            slope_row.append(round(slope_value, 2))
            aspect_row.append(round(aspect_value, 2))
            solar_row.append(round(radiation, 2))

        elevation.append(elev_row)
        slope.append(slope_row)
        aspect.append(aspect_row)
        solar_radiation.append(solar_row)

    buildable_mask = []
    max_slope_threshold = params['slope_range'][1]
    for i in range(grid_height):
        mask_row = []
        for j in range(grid_width):
            s = slope[i][j]
            buildable = 1 if s <= max_slope_threshold else 0
            mask_row.append(buildable)
        buildable_mask.append(mask_row)

    all_elevs = [e for row in elevation for e in row]
    all_slopes = [s for row in slope for s in row]
    area = (grid_width * grid_spacing) * (grid_height * grid_spacing) / 666.7

    return {
        "elevation": elevation,
        "slope": slope,
        "aspect": aspect,
        "solar_radiation": solar_radiation,
        "buildable_mask": buildable_mask,
        "grid_size": grid_spacing,
        "grid_dimensions": {"width": grid_width, "height": grid_height},
        "area": round(area, 2),
        "elevation_range": [round(min(all_elevs), 1), round(max(all_elevs), 1)],
        "slope_range": [round(min(all_slopes), 1), round(max(all_slopes), 1)],
        "average_slope": round(sum(all_slopes) / len(all_slopes), 2),
        "terrain_parameters": {
            "difficulty": difficulty,
            "terrain_type": terrain_type,
            "base_elevation": params['elevation_base'],
            "elevation_variation": params['elevation_range'],
            "ridge_factor": params['ridge_factor']
        }
    }

def process_instance(json_path: str) -> Dict[str, Any]:
    with open(json_path, 'r', encoding='utf-8') as f:
        data = json.load(f)

    instance_info = data.get('instance_info', {})
    instance_id = instance_info.get('instance_id', 'unknown')
    difficulty = instance_info.get('difficulty', 'medium')
    terrain_type = instance_info.get('terrain_type', instance_info.get('terrain_description', 'medium_hill'))

    pva_list = data.get('pva_list', [])
    panel_coords = [(pva['x'], pva['y']) for pva in pva_list]

    if not panel_coords:
        print(f"  [警告] {instance_id} 没有面板坐标数据，跳过")
        return data

    min_x = min(c[0] for c in panel_coords)
    max_x = max(c[0] for c in panel_coords)
    min_y = min(c[1] for c in panel_coords)
    max_y = max(c[1] for c in panel_coords)

    margin = 50
    min_x -= margin
    max_x += margin
    min_y -= margin
    max_y += margin

    print(f"  [{instance_id}] 难度:{difficulty}, 面板数:{len(panel_coords)}, 范围:({min_x:.0f},{max_x:.0f})x({min_y:.0f},{max_y:.0f})")

    terrain_data = generate_terrain_data(
        min_x=min_x, max_x=max_x, min_y=min_y, max_y=max_y,
        difficulty=difficulty, terrain_type=terrain_type, panel_coords=panel_coords
    )

    data['terrain_data'] = terrain_data
    return data

def process_all_instances():
    base_dir = Path(r"c:\Users\er\OneDrive\桌面\人工智能实践赛道\mountain_pv_optimization\data\processed\PV\public")
    categories = ['easy', 'extended']

    total_count = 0
    success_count = 0

    for category in categories:
        category_dir = base_dir / category
        if not category_dir.exists():
            print(f"[目录不存在] {category_dir}")
            continue

        print(f"\n处理 {category} 目录...")
        json_files = list(category_dir.glob("*.json"))
        total_count += len(json_files)

        for json_file in json_files:
            try:
                print(f"  处理: {json_file.name}")
                updated_data = process_instance(str(json_file))
                with open(json_file, 'w', encoding='utf-8') as f:
                    json.dump(updated_data, f, indent=2, ensure_ascii=False)
                success_count += 1
                print(f"  [完成] {json_file.name}")
            except Exception as e:
                print(f"  [错误] {json_file.name}: {str(e)}")

    print(f"\n处理完成: {success_count}/{total_count} 个算例")

if __name__ == '__main__':
    print("=" * 60)
    print("山地光伏算例地形数据生成工具")
    print("=" * 60)
    print("\n开始处理所有算例文件...\n")
    process_all_instances()
    print("\n" + "=" * 60)
    print("所有算例处理完成！")
    print("=" * 60)
