import os
import sys

BASE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
if BASE_DIR not in sys.path:
    sys.path.insert(0, BASE_DIR)
os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'Database.settings')

import django

django.setup()

from django.db.models import Prefetch
from games.A25RW.models import *
import json
import os
from games.A25RW.serializers import *

def export_traits():
    OUTPUT_DIR = os.path.join(BASE_DIR, 'scripts', 'exports', 'rw', 'traits')
    obj = Trait.objects.all()
    records = [A25RWTraitSerializer(o).data for o in obj]
    output_path = os.path.join(os.path.dirname(OUTPUT_DIR), os.path.basename(OUTPUT_DIR) + '.json')
    os.makedirs(os.path.dirname(output_path), exist_ok=True)
    with open(output_path, 'w', encoding='utf-8') as f:
        json.dump(records, f, ensure_ascii=False, separators=(',', ':'))

def export_effects():
    OUTPUT_DIR = os.path.join(BASE_DIR, 'scripts', 'exports', 'rw', 'effects')
    obj = Effect.objects.all().prefetch_related(
        Prefetch('item_set',
            queryset=Item.objects.select_related('name').distinct())
        ).filter(flag=True)
    records = [A25RWEffectSerializer(o).data for o in obj]
    output_path = os.path.join(os.path.dirname(OUTPUT_DIR), os.path.basename(OUTPUT_DIR) + '.json')
    os.makedirs(os.path.dirname(output_path), exist_ok=True)
    with open(output_path, 'w', encoding='utf-8') as f:
        json.dump(records, f, ensure_ascii=False, separators=(',', ':'))

def export_monsters():
    OUTPUT_DIR = os.path.join(BASE_DIR, 'scripts', 'exports', 'rw', 'monsters')
    obj = Enemy.objects.all()
    records = [A25RWEnemySerializer(o).data for o in obj]
    output_path = os.path.join(os.path.dirname(OUTPUT_DIR), os.path.basename(OUTPUT_DIR) + '.json')
    os.makedirs(os.path.dirname(output_path), exist_ok=True)
    with open(output_path, 'w', encoding='utf-8') as f:
        json.dump(records, f, ensure_ascii=False, separators=(',', ':'))

def export_items():
    OUTPUT_DIR = os.path.join(BASE_DIR, 'scripts', 'exports', 'rw', 'items')
    obj = Item.objects.all().filter(visible=True)
    
    records = [A25RWItemSerializer(o).data for o in obj]
    output_path = os.path.join(os.path.dirname(OUTPUT_DIR), os.path.basename(OUTPUT_DIR) + '.json')
    os.makedirs(os.path.dirname(output_path), exist_ok=True)
    with open(output_path, 'w', encoding='utf-8') as f:
        json.dump(records, f, ensure_ascii=False, separators=(',', ':'))

def export_categories():
    OUTPUT_DIR = os.path.join(BASE_DIR, 'scripts', 'exports', 'rw', 'categories')
    obj = Category.objects.all()
    records = [A25RWCategorySerializer(o).data for o in obj]
    output_path = os.path.join(os.path.dirname(OUTPUT_DIR), os.path.basename(OUTPUT_DIR) + '.json')
    os.makedirs(os.path.dirname(output_path), exist_ok=True)
    with open(output_path, 'w', encoding='utf-8') as f:
        json.dump(records, f, ensure_ascii=False, separators=(',', ':'))

def export_shops():
    OUTPUT_DIR = os.path.join(BASE_DIR, 'scripts', 'exports', 'rw', 'shops')
    obj = Shop.objects.all()
    records = [A25RWShopSerializer(o).data for o in obj]
    output_path = os.path.join(os.path.dirname(OUTPUT_DIR), os.path.basename(OUTPUT_DIR) + '.json')
    os.makedirs(os.path.dirname(output_path), exist_ok=True)
    with open(output_path, 'w', encoding='utf-8') as f:
        json.dump(records, f, ensure_ascii=False, separators=(',', ':'))

def export_trees():
    OUTPUT_DIR = os.path.join(BASE_DIR, 'scripts', 'exports', 'rw', 'recipe-trees')
    obj = RecipeTree.objects.all().prefetch_related(Prefetch('recipenode_set',
        queryset=RecipeNode.objects.filter(hide=False)))
    records = [A25RWRecipeTreeSerializer(o).data for o in obj]
    output_path = os.path.join(os.path.dirname(OUTPUT_DIR), os.path.basename(OUTPUT_DIR) + '.json')
    os.makedirs(os.path.dirname(output_path), exist_ok=True)
    with open(output_path, 'w', encoding='utf-8') as f:
        json.dump(records, f, ensure_ascii=False, separators=(',', ':'))

def main():
    export_traits()
    export_effects()
    export_items()
    export_categories()
    export_monsters()
    export_shops()
    export_trees()


if __name__ == '__main__':
    main()
