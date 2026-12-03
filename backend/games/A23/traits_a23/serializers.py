from rest_framework import serializers

from games.A23.items_a23.models import Item
from games.A23.traits_a23.models import Trait
from games._helpers.serializer_helper import LegacyTranslatedField, DefaultSerializer


class A23ItemSerializer(serializers.ModelSerializer):
    id = serializers.CharField(source='slug')
    name = LegacyTranslatedField(obj_prefix='item', field_name='name')

    class Meta:
        model = Item
        fields = ['id', 'name']


class A23TraitSerializerSimple(DefaultSerializer):
    id = serializers.CharField(source='slug')
    name = LegacyTranslatedField(obj_prefix='trait', field_name='name')
    desc = LegacyTranslatedField(obj_prefix='trait', field_name='desc')

    class Meta:
        model = Trait
        fields = ['id', 'name', 'desc']


class A23TraitSerializer(A23TraitSerializerSimple):
    items = A23ItemSerializer(many=True, source='item_set')
    combo1 = A23TraitSerializerSimple()
    combo2 = A23TraitSerializerSimple()

    class Meta(A23TraitSerializerSimple.Meta):
        fields = [
            'id', 'index', 'grade', 'trans_atk', 'trans_heal', 'trans_dbf',
            'trans_buff', 'trans_wpn', 'trans_arm', 'trans_acc', 'trans_tal',
            'trans_syn', 'trans_exp', 'name', 'desc', 'items', 'combo1',
            'combo2',
        ]
