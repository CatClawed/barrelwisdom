import os
import sys

BASE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
if BASE_DIR not in sys.path:
    sys.path.insert(0, BASE_DIR)
os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'Database.settings')

import django

django.setup()

from games.A18.effects_traits_a18.models import *
from games.A18.effects_traits_a18.serializers import *
from games.A18.items_a18.models import *
from games.A18.items_a18.serializers import *
from games.A18.misc_a18.models import *
from games.A18.misc_a18.serializers import *
from games.A18.monsters_a18.models import *
from games.A18.monsters_a18.serializers import *
import json
import os


def export_traits():
    OUTPUT_DIR = os.path.join(BASE_DIR, 'scripts', 'exports', 'firis', 'traits')
    obj = Trait.objects.all()
    records = [A18TraitSerializer(o).data for o in obj]
    output_path = os.path.join(os.path.dirname(OUTPUT_DIR), os.path.basename(OUTPUT_DIR) + '.json')
    os.makedirs(os.path.dirname(output_path), exist_ok=True)
    with open(output_path, 'w', encoding='utf-8') as f:
        json.dump(records, f, ensure_ascii=False, separators=(',', ':'))

def export_effects():
    OUTPUT_DIR = os.path.join(BASE_DIR, 'scripts', 'exports', 'firis', 'effects')
    obj = Effect.objects.all()
    records = [A18EffectSerializerFull(o).data for o in obj]
    output_path = os.path.join(os.path.dirname(OUTPUT_DIR), os.path.basename(OUTPUT_DIR) + '.json')
    os.makedirs(os.path.dirname(output_path), exist_ok=True)
    with open(output_path, 'w', encoding='utf-8') as f:
        json.dump(records, f, ensure_ascii=False, separators=(',', ':'))

def export_monsters():
    OUTPUT_DIR = os.path.join(BASE_DIR, 'scripts', 'exports', 'firis', 'monsters')
    obj = Monster.objects.all()
    records = [A18MonsterFullSerializer(o).data for o in obj]
    output_path = os.path.join(os.path.dirname(OUTPUT_DIR), os.path.basename(OUTPUT_DIR) + '.json')
    os.makedirs(os.path.dirname(output_path), exist_ok=True)
    with open(output_path, 'w', encoding='utf-8') as f:
        json.dump(records, f, ensure_ascii=False, separators=(',', ':'))

def export_items():
    OUTPUT_DIR = os.path.join(BASE_DIR, 'scripts', 'exports', 'firis', 'items')
    obj = Item.objects.all()
    
    records = [A18ItemSerializer(o).data for o in obj]
    output_path = os.path.join(os.path.dirname(OUTPUT_DIR), os.path.basename(OUTPUT_DIR) + '.json')
    os.makedirs(os.path.dirname(output_path), exist_ok=True)
    with open(output_path, 'w', encoding='utf-8') as f:
        json.dump(records, f, ensure_ascii=False, separators=(',', ':'))

def export_catalysts():
    OUTPUT_DIR = os.path.join(BASE_DIR, 'scripts', 'exports', 'firis', 'catalysts')
    obj = Catalyst.objects.all()
    
    records = [A18CatalystSerializer(o).data for o in obj]
    output_path = os.path.join(os.path.dirname(OUTPUT_DIR), os.path.basename(OUTPUT_DIR) + '.json')
    os.makedirs(os.path.dirname(output_path), exist_ok=True)
    with open(output_path, 'w', encoding='utf-8') as f:
        json.dump(records, f, ensure_ascii=False, separators=(',', ':'))

def export_recipe_ideas():
    OUTPUT_DIR = os.path.join(BASE_DIR, 'scripts', 'exports', 'firis', 'recipe-ideas')
    obj = Item.objects.all().filter(recipeidea__isnull=False).distinct()
    
    records = [A18RecipeItemSerializer(o).data for o in obj]
    output_path = os.path.join(os.path.dirname(OUTPUT_DIR), os.path.basename(OUTPUT_DIR) + '.json')
    os.makedirs(os.path.dirname(output_path), exist_ok=True)
    with open(output_path, 'w', encoding='utf-8') as f:
        json.dump(records, f, ensure_ascii=False, separators=(',', ':'))

def export_categories():
    OUTPUT_DIR = os.path.join(BASE_DIR, 'scripts', 'exports', 'firis', 'categories')
    obj = Category.objects.all()
    records = [A18CategoryItemSerializer(o).data for o in obj]
    output_path = os.path.join(os.path.dirname(OUTPUT_DIR), os.path.basename(OUTPUT_DIR) + '.json')
    os.makedirs(os.path.dirname(output_path), exist_ok=True)
    with open(output_path, 'w', encoding='utf-8') as f:
        json.dump(records, f, ensure_ascii=False, separators=(',', ':'))

def export_races():
    OUTPUT_DIR = os.path.join(BASE_DIR, 'scripts', 'exports', 'firis', 'races')
    obj = Race.objects.all()
    records = [A18RaceListSerializer(o).data for o in obj]
    output_path = os.path.join(os.path.dirname(OUTPUT_DIR), os.path.basename(OUTPUT_DIR) + '.json')
    os.makedirs(os.path.dirname(output_path), exist_ok=True)
    with open(output_path, 'w', encoding='utf-8') as f:
        json.dump(records, f, ensure_ascii=False, separators=(',', ':'))

def export_shops():
    OUTPUT_DIR = os.path.join(BASE_DIR, 'scripts', 'exports', 'firis', 'shops')
    obj = Shop.objects.all()
    records = A18ShopListSerializer(obj, many=True).data
    output_path = os.path.join(os.path.dirname(OUTPUT_DIR), 'shops.json')
    os.makedirs(os.path.dirname(output_path), exist_ok=True)
    with open(output_path, 'w', encoding='utf-8') as f:
        json.dump(records, f, ensure_ascii=False, separators=(',', ':'))



export_traits()
export_effects()
export_items()
export_catalysts()
export_recipe_ideas()
export_categories()
export_monsters()
export_races()
export_shops()
