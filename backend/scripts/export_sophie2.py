import json
import os
import sys

BASE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, BASE_DIR)
os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'Database.settings')

import django

django.setup()

from games.A23.effects_a23.models import Effect
from games.A23.effects_a23.serializers import A23EffectSerializerFull
from games.A23.items_a23.models import Book, Category, Item, RecipeIdea
from games.A23.items_a23.serializers import (
    A23BookSerializer,
    A23CategoryItemSerializer,
    A23ItemSerializer,
    A23RecipeIdeaSerializer,
    A23SeedSerializer,
)
from games.A23.monsters_a23.models import Monster
from games.A23.monsters_a23.serializers import A23MonsterSerializerFull
from games.A23.regions_a23.models import GatherNode2, Region2
from games.A23.regions_a23.serializers import (
    A23MajorGatherSerializer,
    A23RegionSerializer,
)
from games.A23.traits_a23.models import Trait
from games.A23.traits_a23.serializers import A23TraitSerializer


OUTPUT_DIR = os.path.join(BASE_DIR, 'scripts', 'exports', 'sophie2')


def export_records(directory, queryset, serializer_class, id_field='id'):
    records = []
    for instance in queryset:
        data = serializer_class(instance).data
        record_id = data.get(id_field)
        if record_id is None:
            raise ValueError(
                f'{serializer_class.__name__} returned no {id_field} '
                f'for {instance!r}'
            )
        records.append(data)

    os.makedirs(OUTPUT_DIR, exist_ok=True)
    file_path = os.path.join(OUTPUT_DIR, f'{directory}.json')
    with open(file_path, 'w', encoding='utf-8') as output_file:
        json.dump(records, output_file, ensure_ascii=False, separators=(',', ':'))


def export_items():
    export_records(
        'items',
        Item.objects.all(),
        A23ItemSerializer,
    )


def export_books():
    export_records(
        'recipe-books',
        Book.objects.all(),
        A23BookSerializer,
    )


def export_categories():
    export_records(
        'categories',
        Category.objects.all(),
        A23CategoryItemSerializer,
    )


def export_effects():
    export_records(
        'effects',
        Effect.objects.all(),
        A23EffectSerializerFull,
    )


def export_traits():
    export_records(
        'traits',
        Trait.objects.all(),
        A23TraitSerializer,
    )


def export_monsters():
    export_records(
        'monsters',
        Monster.objects.all(),
        A23MonsterSerializerFull,
    )


def export_regions():
    records = []
    for region in Region2.objects.filter(parent__isnull=True):
        data = A23RegionSerializer(
            region,
            context={'exclude_childhood_dreamland_major_nodes': True},
        ).data
        data['areas'] = [
            area
            for area in data['areas']
            if set(area) - {'id', 'name'}
        ]
        if not data['areas'] and not data['chests']:
            continue

        region_id = data.get('id')
        if region_id is None:
            raise ValueError(
                f'{A23RegionSerializer.__name__} returned no id for {region!r}'
            )
        records.append(data)

    os.makedirs(OUTPUT_DIR, exist_ok=True)
    file_path = os.path.join(OUTPUT_DIR, 'locations.json')
    with open(file_path, 'w', encoding='utf-8') as output_file:
        json.dump(records, output_file, ensure_ascii=False, separators=(',', ':'))


def export_recipes():
    export_records(
        'recipe-ideas',
        RecipeIdea.objects.all(),
        A23RecipeIdeaSerializer,
    )


def export_seeds():
    export_records(
        'seeds',
        Item.objects.filter(from_seed__isnull=True, seedset__isnull=False).distinct(),
        A23SeedSerializer,
    )


def export_major_gathering():
    queryset = GatherNode2.objects.filter(major=True).exclude(
        climate__loc__reg_en__iexact='Childhood Dreamland'
    )
    data = A23MajorGatherSerializer(queryset).data
    os.makedirs(OUTPUT_DIR, exist_ok=True)
    file_path = os.path.join(OUTPUT_DIR, 'major-gathering.json')
    with open(file_path, 'w', encoding='utf-8') as output_file:
        json.dump(data, output_file, ensure_ascii=False, separators=(',', ':'))


def main():
    export_items()
    export_books()
    export_categories()
    export_effects()
    export_traits()
    export_monsters()
    export_regions()
    export_recipes()
    export_seeds()
    export_major_gathering()


if __name__ == '__main__':
    main()
