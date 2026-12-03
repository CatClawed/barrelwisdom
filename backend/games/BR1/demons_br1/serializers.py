from collections import OrderedDict

from rest_framework import serializers

from games.BR1.areas_br1.serializers import BR1AreaSerializer
from games.BR1.demons_br1.models import Demon
from games.BR1.items_br1.models import Item


class BR1ItemSerializerSimple(serializers.ModelSerializer):
    id = serializers.CharField(source='slug')
    name = serializers.SerializerMethodField()

    class Meta:
        model = Item
        fields = ['id', 'name']

    def get_name(self, obj):
        return {'en': obj.name} if obj.name else {}


class BR1DemonSerializerSimple(serializers.ModelSerializer):
    id = serializers.CharField(source='slug')
    name = serializers.SerializerMethodField()
    race = serializers.SerializerMethodField()

    class Meta:
        model = Demon
        fields = ['id', 'index', 'name', 'race']

    def get_name(self, obj):
        return {'en': obj.name} if obj.name else {}

    def get_race(self, obj):
        return {'en': obj.race} if obj.race else {}


class BR1DemonSerializer(serializers.ModelSerializer):
    id = serializers.CharField(source='slug')
    name = serializers.SerializerMethodField()
    flavor = serializers.SerializerMethodField()
    race = serializers.SerializerMethodField()
    locations = BR1AreaSerializer(many=True)
    item_set = BR1ItemSerializerSimple(many=True)

    class Meta:
        model = Demon
        fields = [
            'id', 'index', 'name', 'flavor', 'race', 'hp', 'atk', 'dfn',
            'agi', 'luk', 'slash', 'impact', 'pierce', 'heart', 'locations',
            'item_set',
        ]

    def get_name(self, obj):
        return {'en': obj.name} if obj.name else {}

    def get_flavor(self, obj):
        return {'en': obj.flavor} if obj.flavor else {}

    def get_race(self, obj):
        return {'en': obj.race} if obj.race else {}

    def to_representation(self, instance):
        result = super().to_representation(instance)
        return OrderedDict(
            (key, value)
            for key, value in result.items()
            if value not in (None, [], '', {})
        )
