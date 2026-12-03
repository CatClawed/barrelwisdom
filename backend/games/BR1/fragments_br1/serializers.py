from collections import OrderedDict
from rest_framework import serializers
from games.BR1.fragments_br1.models import Fragment, Upgrade
from games.BR1.items_br1.models import Item

class BR1ItemSerializerSimple(serializers.ModelSerializer):
    id = serializers.CharField(source='slug')
    name = serializers.SerializerMethodField()

    class Meta:
        model = Item
        fields = ['id', 'name']

    def get_name(self, obj):
        return {'en': obj.name} if obj.name else {}

class BR1UpgradeSerializer(serializers.ModelSerializer):
    item = BR1ItemSerializerSimple()
    class Meta:
        model = Upgrade
        fields = ['item', 'num']

class BR1FragmentSerializer(serializers.ModelSerializer):
    id = serializers.CharField(source='slug')
    name = serializers.SerializerMethodField()
    effect = serializers.SerializerMethodField()
    upgrades = BR1UpgradeSerializer(many=True)

    class Meta:
        model = Fragment
        fields = ['id', 'name', 'effect', 'upgrades']

    def get_name(self, obj):
        return {'en': obj.name} if obj.name else {}

    def get_effect(self, obj):
        return {'en': obj.effect} if obj.effect else {}

    def to_representation(self, instance):
        result = super(BR1FragmentSerializer, self).to_representation(instance)
        return OrderedDict((k, v) for k, v in result.items() 
                           if v not in [None, [], '', {}])