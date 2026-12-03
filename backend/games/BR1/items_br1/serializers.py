from collections import OrderedDict

from rest_framework import serializers

from games.BR1.areas_br1.serializers import BR1AreaSerializer
from games.BR1.demons_br1.serializers import BR1DemonSerializerSimple
from games.BR1.items_br1.models import Ingredient, Item
from games.BR1.missions_br1.models import Mission


class BR1MissionSerializerName(serializers.ModelSerializer):
    id = serializers.CharField(source='slug')
    name = serializers.SerializerMethodField()

    class Meta:
        model = Mission
        fields = ['id', 'name']

    def get_name(self, obj):
        return {'en': obj.name} if obj.name else {}


class BR1ItemSerializerName(serializers.ModelSerializer):
    id = serializers.CharField(source='slug')
    name = serializers.SerializerMethodField()

    class Meta:
        model = Item
        fields = ['id', 'name']

    def get_name(self, obj):
        return {'en': obj.name} if obj.name else {}


class BR1IngredientSerializer(serializers.ModelSerializer):
    item = BR1ItemSerializerName()

    class Meta:
        model = Ingredient
        fields = ['item', 'num']

    def to_representation(self, instance):
        result = super().to_representation(instance)
        return OrderedDict(
            (key, value)
            for key, value in result.items()
            if value not in (None, [], '', {})
        )


class BR1ItemSerializerSimple(serializers.ModelSerializer):
    id = serializers.CharField(source='slug')
    name = serializers.SerializerMethodField()
    desc = serializers.SerializerMethodField()
    effect = serializers.SerializerMethodField()

    class Meta:
        model = Item
        fields = ['id', 'index', 'name', 'desc', 'effect', 'kind']

    def get_name(self, obj):
        return {'en': obj.name} if obj.name else {}

    def get_desc(self, obj):
        return {'en': obj.desc} if obj.desc else {}

    def get_effect(self, obj):
        return {'en': obj.effect} if obj.effect else {}

    def to_representation(self, instance):
        result = super().to_representation(instance)
        return OrderedDict(
            (key, value)
            for key, value in result.items()
            if value not in (None, [], '', {})
        )


class BR1ItemSerializer(serializers.ModelSerializer):
    id = serializers.CharField(source='slug')
    name = serializers.SerializerMethodField()
    desc = serializers.SerializerMethodField()
    effect = serializers.SerializerMethodField()
    acquisition = serializers.SerializerMethodField()
    locations = BR1AreaSerializer(many=True)
    demons = BR1DemonSerializerSimple(many=True)
    ingredient_set = BR1IngredientSerializer(many=True)
    missions = BR1MissionSerializerName(many=True)

    class Meta:
        model = Item
        fields = [
            'id', 'index', 'name', 'desc', 'effect', 'acquisition', 'kind',
            'demons', 'locations', 'ingredient_set', 'missions',
        ]

    def get_name(self, obj):
        return {'en': obj.name} if obj.name else {}

    def get_desc(self, obj):
        return {'en': obj.desc} if obj.desc else {}

    def get_effect(self, obj):
        return {'en': obj.effect} if obj.effect else {}

    def get_acquisition(self, obj):
        return {'en': obj.acquisition} if obj.acquisition else {}

    def to_representation(self, instance):
        result = super().to_representation(instance)
        return OrderedDict(
            (key, value)
            for key, value in result.items()
            if value not in (None, [], '', {})
        )
