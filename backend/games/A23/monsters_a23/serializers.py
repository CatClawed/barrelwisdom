from collections import OrderedDict

from rest_framework import serializers

from games.A23.monsters_a23.models import Monster
from games.A23.regions_a23.models import Climate2
from games.A23.misc_a23.serializers import A23CharacterSerializer, A23ItemNameSerializer
from games._helpers.serializer_helper import LegacyTranslatedField


class A23MonsterSerializer(serializers.ModelSerializer):
    id = serializers.CharField(source='slug')
    name = LegacyTranslatedField(obj_prefix='mon', field_name='name')

    class Meta:
        model = Monster
        fields = ['id', 'index', 'kind', 'name']

    def to_representation(self, instance):
        result = super().to_representation(instance)
        return OrderedDict(
            (key, value)
            for key, value in result.items()
            if value not in (None, '', [], {}, False)
        )


class A23LocationSerializer(serializers.ModelSerializer):
    id = serializers.CharField(source='loc.parent.slug')
    name = serializers.SerializerMethodField()

    class Meta:
        model = Climate2
        fields = ['id', 'name']

    def get_name(self, obj):
        region = obj.loc.parent
        return {
            language: getattr(region, f'reg_{language}')
            for language in ('en', 'ja', 'ko', 'sc', 'tc')
            if getattr(region, f'reg_{language}')
        }


class A23MonsterSerializerFull(serializers.ModelSerializer):
    id = serializers.CharField(source='slug')
    name = LegacyTranslatedField(obj_prefix='mon', field_name='name')
    desc1 = LegacyTranslatedField(obj_prefix='mon', field_name='desc1')
    desc2 = LegacyTranslatedField(obj_prefix='mon', field_name='desc2')
    desc3 = LegacyTranslatedField(obj_prefix='mon', field_name='desc3')
    desc4 = LegacyTranslatedField(obj_prefix='mon', field_name='desc4')
    char1 = A23CharacterSerializer(allow_null=True)
    char2 = A23CharacterSerializer(allow_null=True)
    char3 = A23CharacterSerializer(allow_null=True)
    char4 = A23CharacterSerializer(allow_null=True)
    drops = A23ItemNameSerializer(many=True)
    locations = A23LocationSerializer(many=True, source='climate2_set')

    class Meta:
        model = Monster
        fields = [
            'id', 'index', 'kind', 'name', 'drops', 'locations',
            'resist_phys', 'resist_mag', 'resist_fire', 'resist_ice',
            'resist_thun', 'resist_wind', 'hp_rank', 'str_rank', 'def_rank',
            'spd_rank', 'desc1', 'desc2', 'desc3', 'desc4', 'isDLC',
            'ailment0', 'ailment1', 'ailment2', 'ailment3', 'ailment4',
            'ailment5', 'ailment6', 'ailment7', 'ailment8', 'ailment9',
            'ailment10', 'char1', 'char2', 'char3', 'char4',
        ]

    def to_representation(self, instance):
        result = super().to_representation(instance)
        unique_locations = []
        for location in result['locations']:
            if location not in unique_locations:
                unique_locations.append(location)
        result['locations'] = unique_locations
        return OrderedDict(
            (key, value)
            for key, value in result.items()
            if value not in (None, '', [], {}, False)
        )
