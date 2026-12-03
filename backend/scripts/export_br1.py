import json
import os
import sys

BASE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, BASE_DIR)
os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'Database.settings')

import django

django.setup()

from games.BR1.demons_br1.models import Demon
from games.BR1.demons_br1.serializers import BR1DemonSerializer
from games.BR1.fragments_br1.models import Fragment
from games.BR1.fragments_br1.serializers import BR1FragmentSerializer
from games.BR1.items_br1.models import Item
from games.BR1.items_br1.serializers import BR1ItemSerializer
from games.BR1.missions_br1.models import Mission
from games.BR1.missions_br1.serializers import BR1Missionerializer
from games.BR1.skills_br1.models import Skill
from games.BR1.skills_br1.serializers import BR1SkillSerializer


OUTPUT_DIR = os.path.join(BASE_DIR, 'scripts', 'exports', 'bluereflection')


def export_records(directory, queryset, serializer_class, key_field='id'):
    records = []
    for instance in queryset:
        data = serializer_class(instance).data
        record_key = data.get(key_field)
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
    queryset = Item.objects.prefetch_related(
        'demons',
        'locations',
        'ingredient_set__item',
        'missions',
    )
    export_records('items', queryset, BR1ItemSerializer)


def export_demons():
    queryset = Demon.objects.prefetch_related('locations', 'item_set')
    export_records('demons', queryset, BR1DemonSerializer)


def export_missions():
    data = BR1Missionerializer(Mission.objects.all(), many=True).data
    os.makedirs(OUTPUT_DIR, exist_ok=True)
    file_path = os.path.join(OUTPUT_DIR, 'missions.json')
    with open(file_path, 'w', encoding='utf-8') as output_file:
        json.dump(data, output_file, ensure_ascii=False, separators=(',', ':'))


def export_fragments():
    queryset = Fragment.objects.prefetch_related('upgrades__item')
    export_records('fragments', queryset, BR1FragmentSerializer)


def export_skills():
    skills_by_character = {}
    queryset = Skill.objects.all()

    for skill in queryset:
        data = BR1SkillSerializer(skill).data
        character = data.get('character', {}).get('en')
        if character is None:
            raise ValueError(f'{BR1SkillSerializer.__name__} returned no character for {skill!r}')

        character_skills = skills_by_character.setdefault(
            character,
            {'levelUp': [], 'adst': []},
        )
        section = 'levelUp' if skill.lvl is not None else 'adst'
        character_skills[section].append(data)

    os.makedirs(OUTPUT_DIR, exist_ok=True)
    file_path = os.path.join(OUTPUT_DIR, 'skills.json')
    with open(file_path, 'w', encoding='utf-8') as output_file:
        json.dump(
            skills_by_character,
            output_file,
            ensure_ascii=False,
            separators=(',', ':'),
        )


def main():
    export_items()
    export_demons()
    export_missions()
    export_fragments()
    export_skills()


if __name__ == '__main__':
    main()
