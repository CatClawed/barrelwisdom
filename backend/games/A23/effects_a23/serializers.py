from collections import OrderedDict

from rest_framework import serializers

from games.A23.effects_a23.models import AdvData, Effect
from games.A23.items_a23.models import EffectData
from games._helpers.serializer_helper import LegacyTranslatedField


class A23EffectSerializer(serializers.ModelSerializer):
    id = serializers.CharField(source='slug')
    name = LegacyTranslatedField(obj_prefix='eff', field_name='name')
    desc = LegacyTranslatedField(obj_prefix='eff', field_name='desc')

    class Meta:
        model = Effect
        fields = ['id', 'index', 'name', 'desc']


class A23EffectDataSerializer(serializers.ModelSerializer):
    id = serializers.SerializerMethodField()
    name = LegacyTranslatedField(
        obj_prefix='item', field_name='name', obj_path='line.item'
    )

    class Meta:
        model = EffectData
        fields = ['id', 'name']

    def get_id(self, obj):
        return obj.line.item.slug if obj.line_id and obj.line.item_id else None

    def to_representation(self, instance):
        result = super().to_representation(instance)
        return OrderedDict(
            (key, value)
            for key, value in result.items()
            if value not in (None, '', [], {})
        )


class A23AdvDataSerializer(serializers.ModelSerializer):
    class Meta:
        model = AdvData
        fields = [
            'baseAtt', 'attTag0', 'actTag0', 'min_1_0', 'max_1_0',
            'min_2_0', 'max_2_0',
        ]

    def to_representation(self, instance):
        result = super().to_representation(instance)
        return OrderedDict(
            (key, value)
            for key, value in result.items()
            if value not in (None, '', [], {})
        )


class A23EffectSerializerFull(A23EffectSerializer):
    items = serializers.SerializerMethodField()
    advanced = A23AdvDataSerializer(many=True)

    class Meta(A23EffectSerializer.Meta):
        fields = ['id', 'index', 'name', 'desc', 'advanced', 'items']

    def get_items(self, obj):
        effect_data = obj.effectdata_set.filter(line__isnull=False)
        return A23EffectDataSerializer(
            effect_data, many=True, context=self.context
        ).data
