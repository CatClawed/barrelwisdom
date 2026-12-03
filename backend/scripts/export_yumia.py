import os
import sys

BASE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
if BASE_DIR not in sys.path:
    sys.path.insert(0, BASE_DIR)
os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'Database.settings')

import django

django.setup()

import ast
from scripts.util import import_generic
from games.A26.items_a26.models import *
from games.A26.misc_a26.models import *
from games.A26.monsters_a26.models import *
from django.db.models import Q
import json
import os
from games.A26.items_a26.serializers import *
from games.A26.monsters_a26.serializers import *


def export_items():
    OUTPUT_DIR = os.path.join(BASE_DIR, 'scripts', 'exports', 'yumia', 'items')
    obj = Item.objects.all().filter(hidden=False)
    
    records = [A26ItemSerializer(o).data for o in obj]
    output_path = os.path.join(os.path.dirname(OUTPUT_DIR), os.path.basename(OUTPUT_DIR) + '.json')
    os.makedirs(os.path.dirname(output_path), exist_ok=True)
    with open(output_path, 'w', encoding='utf-8') as f:
        json.dump(records, f, ensure_ascii=False, separators=(',', ':'))

def export_categories():
    OUTPUT_DIR = os.path.join(BASE_DIR, 'scripts', 'exports', 'yumia', 'categories')
    obj = Category.objects.filter(
        Q(item__isnull=False) | Q(recipeeffect__isnull=False)).distinct()
    records = [A26CategoryFullSerializer(o).data for o in obj]
    output_path = os.path.join(os.path.dirname(OUTPUT_DIR), os.path.basename(OUTPUT_DIR) + '.json')
    os.makedirs(os.path.dirname(output_path), exist_ok=True)
    with open(output_path, 'w', encoding='utf-8') as f:
        json.dump(records, f, ensure_ascii=False, separators=(',', ':'))

def export_materials():
    OUTPUT_DIR = os.path.join(BASE_DIR, 'scripts', 'exports', 'yumia', 'materials')
    obj = Material.objects.all()
    records = [A26MaterialSerializer(o).data for o in obj]
    output_path = os.path.join(os.path.dirname(OUTPUT_DIR), os.path.basename(OUTPUT_DIR) + '.json')
    os.makedirs(os.path.dirname(output_path), exist_ok=True)
    with open(output_path, 'w', encoding='utf-8') as f:
        json.dump(records, f, ensure_ascii=False, separators=(',', ':'))

def export_traits():
    OUTPUT_DIR = os.path.join(BASE_DIR, 'scripts', 'exports', 'yumia', 'traits')
    obj = Trait.objects.all()
    records = [A26TraitSerializer(o).data for o in obj]
    output_path = os.path.join(os.path.dirname(OUTPUT_DIR), os.path.basename(OUTPUT_DIR) + '.json')
    os.makedirs(os.path.dirname(output_path), exist_ok=True)
    with open(output_path, 'w', encoding='utf-8') as f:
        json.dump(records, f, ensure_ascii=False, separators=(',', ':'))

def export_monsters():
    OUTPUT_DIR = os.path.join(BASE_DIR, 'scripts', 'exports', 'yumia', 'monsters')
    obj = Monster.objects.all()
    records = [A26MonsterSerializer(o).data for o in obj]
    output_path = os.path.join(os.path.dirname(OUTPUT_DIR), os.path.basename(OUTPUT_DIR) + '.json')
    os.makedirs(os.path.dirname(output_path), exist_ok=True)
    with open(output_path, 'w', encoding='utf-8') as f:
        json.dump(records, f, ensure_ascii=False, separators=(',', ':'))

def export_races():
    OUTPUT_DIR = os.path.join(BASE_DIR, 'scripts', 'exports', 'yumia', 'races')
    obj = Race.objects.all()
    records = [A26RaceSerializer(o).data for o in obj]
    output_path = os.path.join(os.path.dirname(OUTPUT_DIR), os.path.basename(OUTPUT_DIR) + '.json')
    os.makedirs(os.path.dirname(output_path), exist_ok=True)
    with open(output_path, 'w', encoding='utf-8') as f:
        json.dump(records, f, ensure_ascii=False, separators=(',', ':'))

def export_effects():
    OUTPUT_DIR = os.path.join(BASE_DIR, 'scripts', 'exports', 'yumia', 'effects')
    obj = Effect.objects.all()
    records = [A26EffectSerializer(o).data for o in obj]
    output_path = os.path.join(os.path.dirname(OUTPUT_DIR), os.path.basename(OUTPUT_DIR) + '.json')
    os.makedirs(os.path.dirname(output_path), exist_ok=True)
    with open(output_path, 'w', encoding='utf-8') as f:
        json.dump(records, f, ensure_ascii=False, separators=(',', ':'))

def export_maps():
    OUTPUT_DIR = os.path.join(BASE_DIR, 'scripts', 'exports', 'yumia', 'maps')
    obj = Item.objects.get(id=392)
    treasure_trove_locations = A26CoordinateSerializer(obj.location.all(), many=True).data

    obj = Coordinate.objects.all().filter(label=0)
    memory_vial_locations = A26CoordinateSerializer(obj, many=True).data
    data = {
        'treasure-trove-key-locations': treasure_trove_locations,
        'memory-vial-locations': memory_vial_locations,
    }
    file_path = os.path.join(os.path.dirname(OUTPUT_DIR), 'maps.json')
    os.makedirs(os.path.dirname(file_path), exist_ok=True)
    with open(file_path, 'w', encoding='utf-8') as f:
        json.dump(data, f, ensure_ascii=False, separators=(',', ':'))


export_items()
export_categories()
export_materials()
export_traits()
export_monsters()
export_races()
export_maps()
export_effects()
