import os
import sys

BASE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
if BASE_DIR not in sys.path:
    sys.path.insert(0, BASE_DIR)
os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'Database.settings')

import django

django.setup()

from django.db.models import Prefetch
from games.A12.areadata_a12.models import *
from games.A12.areadata_a12.serializers import *
from games.A12.categories_a12.models import *
from games.A12.categories_a12.serializers import *
from games.A12.effects_a12.models import *
from games.A12.effects_a12.serializers import *
from games.A12.items_a12.models import *
from games.A12.items_a12.serializers import *
from games.A12.monsters_a12.models import *
from games.A12.monsters_a12.serializers import *
from games.A12.regions_a12.models import *
from games.A12.regions_a12.serializers import *
from games.A12.traits_a12.models import *
from games.A12.traits_a12.serializers import *
import json
import os


def export_traits():
    OUTPUT_DIR = os.path.join(BASE_DIR, 'scripts', 'exports', 'totori', 'traits')
    obj = Trait.objects.all()
    records = [A12TraitSerializer(o).data for o in obj]
    output_path = os.path.join(os.path.dirname(OUTPUT_DIR), os.path.basename(OUTPUT_DIR) + '.json')
    os.makedirs(os.path.dirname(output_path), exist_ok=True)
    with open(output_path, 'w', encoding='utf-8') as f:
        json.dump(records, f, ensure_ascii=False, separators=(',', ':'))

def export_effects():
    OUTPUT_DIR = os.path.join(BASE_DIR, 'scripts', 'exports', 'totori', 'effects')
    obj = Effect.objects.all()
    records = [A12EffectSerializer(o).data for o in obj]
    output_path = os.path.join(os.path.dirname(OUTPUT_DIR), os.path.basename(OUTPUT_DIR) + '.json')
    os.makedirs(os.path.dirname(output_path), exist_ok=True)
    with open(output_path, 'w', encoding='utf-8') as f:
        json.dump(records, f, ensure_ascii=False, separators=(',', ':'))

def export_monsters():
    OUTPUT_DIR = os.path.join(BASE_DIR, 'scripts', 'exports', 'totori', 'monsters')
    obj = Monster.objects.all()
    records = [A12MonsterSerializer(o).data for o in obj]
    output_path = os.path.join(os.path.dirname(OUTPUT_DIR), os.path.basename(OUTPUT_DIR) + '.json')
    os.makedirs(os.path.dirname(output_path), exist_ok=True)
    with open(output_path, 'w', encoding='utf-8') as f:
        json.dump(records, f, ensure_ascii=False, separators=(',', ':'))

def export_items():
    OUTPUT_DIR = os.path.join(BASE_DIR, 'scripts', 'exports', 'totori', 'items')
    obj = Item.objects.all()
    
    records = [A12ItemFullSerializer(o).data for o in obj]
    output_path = os.path.join(os.path.dirname(OUTPUT_DIR), os.path.basename(OUTPUT_DIR) + '.json')
    os.makedirs(os.path.dirname(output_path), exist_ok=True)
    with open(output_path, 'w', encoding='utf-8') as f:
        json.dump(records, f, ensure_ascii=False, separators=(',', ':'))

def export_books():
    OUTPUT_DIR = os.path.join(BASE_DIR, 'scripts', 'exports', 'totori', 'recipe-books')
    obj = Book.objects.all()
    
    records = [A12BookSerializer(o).data for o in obj]
    output_path = os.path.join(os.path.dirname(OUTPUT_DIR), os.path.basename(OUTPUT_DIR) + '.json')
    os.makedirs(os.path.dirname(output_path), exist_ok=True)
    with open(output_path, 'w', encoding='utf-8') as f:
        json.dump(records, f, ensure_ascii=False, separators=(',', ':'))

def export_categories():
    OUTPUT_DIR = os.path.join(BASE_DIR, 'scripts', 'exports', 'totori', 'categories')
    obj = Category.objects.all()
    records = [A12CategoryDataSerializer(o).data for o in obj]
    output_path = os.path.join(os.path.dirname(OUTPUT_DIR), os.path.basename(OUTPUT_DIR) + '.json')
    os.makedirs(os.path.dirname(output_path), exist_ok=True)
    with open(output_path, 'w', encoding='utf-8') as f:
        json.dump(records, f, ensure_ascii=False, separators=(',', ':'))

def export_areas():
    OUTPUT_DIR = os.path.join(BASE_DIR, 'scripts', 'exports', 'totori', 'locations')
    obj = Area.objects.all()
    records = A12AreaSerializer(obj, many=True).data
    output_path = os.path.join(os.path.dirname(OUTPUT_DIR), 'locations.json')
    os.makedirs(os.path.dirname(output_path), exist_ok=True)
    with open(output_path, 'w', encoding='utf-8') as f:
        json.dump(records, f, ensure_ascii=False, separators=(',', ':'))



export_traits()
export_effects()
export_items()
export_books()
export_categories()
export_monsters()
export_areas()
