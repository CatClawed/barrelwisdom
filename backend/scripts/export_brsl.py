import json
import os
import sys


BASE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, BASE_DIR)
os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'Database.settings')

import django

django.setup()

from games.BRSL.demons_brsl.models import Demon
from games.BRSL.demons_brsl.serializers import BRSLDemonSerializer
from games.BRSL.facilities_brsl.models import Facility, FacilitySet
from games.BRSL.facilities_brsl.serializers import (
    BRSLFacilitySerializer,
    BRSLFacilitySetSerializer,
)
from games.BRSL.fragments_brsl.models import (
    Character,
    Choice,
    Event,
    Fragment,
    SchoolLocations
)
from games.BRSL.fragments_brsl.serializers import (
    BRSLChoiceSerializer,
    BRSLEventSerializer,
    BRSLFragmentSerializer,
    BRSLSchoolLocationSerializer
)
from games.BRSL.items_brsl.models import Category, Item, Unit
from games.BRSL.items_brsl.serializers import (
    BRSLCategorySerializer,
    BRSLItemSerializer,
    BRSLUnitSerializer,
)
from games.BRSL.regions_brsl.models import Region
from games.BRSL.regions_brsl.serializers import BRSLRegionSerializer
from games.BRSL.skills_brsl.serializers import BRSLCharacterSkillSerializer


OUTPUT_DIR = os.path.join(BASE_DIR, 'scripts', 'exports', 'second-light')


def export_records(directory, queryset, serializer_class, key_field='id'):
    records = []
    for instance in queryset:
        data = serializer_class(instance).data
        record_key = instance.pk if key_field is None else data.get(key_field)
        if record_key is None:
            raise ValueError(
                f'{serializer_class.__name__} returned no {key_field!r} '
                f'for {instance!r}'
            )
        records.append(data)

    os.makedirs(OUTPUT_DIR, exist_ok=True)
    file_path = os.path.join(OUTPUT_DIR, f'{directory}.json')
    with open(file_path, 'w', encoding='utf-8') as output_file:
        json.dump(records, output_file, ensure_ascii=False, separators=(',', ':'))


def export_items():
    export_records('items', Item.objects.all(), BRSLItemSerializer)


def export_demons():
    export_records('demons', Demon.objects.all(), BRSLDemonSerializer)


def export_regions():
    export_records('locations', Region.objects.all(), BRSLRegionSerializer)


def export_categories():
    export_records('categories', Category.objects.all(), BRSLCategorySerializer)


def export_units():
    export_records('units', Unit.objects.all(), BRSLUnitSerializer)


def export_facilities():
    export_records('facilities', Facility.objects.all(), BRSLFacilitySerializer)


def export_facility_sets():
    export_records(
        'facility-sets',
        FacilitySet.objects.all(),
        BRSLFacilitySetSerializer,
        key_field='index',
    )


def export_events():
    export_records(
        'fragments-and-dates',
        Event.objects.all(),
        BRSLEventSerializer,
        key_field='index',
    )

def export_locations():
    records = [
        *BRSLRegionSerializer(Region.objects.all(), many=True).data,
        *BRSLSchoolLocationSerializer(SchoolLocations.objects.all(), many=True).data,
    ]
    os.makedirs(OUTPUT_DIR, exist_ok=True)
    file_path = os.path.join(OUTPUT_DIR, 'locations.json')
    with open(file_path, 'w', encoding='utf-8') as output_file:
        json.dump(records, output_file, ensure_ascii=False, separators=(',', ':'))


def export_characters():
    export_records(
        'characters',
        Character.objects.all(),
        BRSLCharacterSkillSerializer,
    )


def main():
    export_items()
    export_demons()
    # Regions and school locations share the locations export file.
    export_categories()
    export_units()
    export_facilities()
    export_facility_sets()
    export_events()
    export_locations()
    export_characters()


if __name__ == '__main__':
    main()
