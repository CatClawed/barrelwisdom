from rest_framework import serializers
from games.BRSL.items_brsl.serializers import BRSLItemNameSerializer, BRSLRegionNameSerializer
from games.BRSL.demons_brsl.models import Demon
from collections import OrderedDict
from games._helpers.serializer_helper import LegacyTranslatedField
        
class BRSLDemonSimpleSerializer(serializers.ModelSerializer):
    id = serializers.CharField(source='slug')
    name = LegacyTranslatedField(obj_prefix='demon', field_name='name')
    class Meta:
        model = Demon
        fields = ['id', 'index', 'name', 'isDLC']
        
class BRSLDemonSerializer(serializers.ModelSerializer):
    id = serializers.CharField(source='slug')
    name = LegacyTranslatedField(obj_prefix='demon', field_name='name')
    desc = LegacyTranslatedField(obj_prefix='demon', field_name='desc')
    region_set = BRSLRegionNameSerializer(many=True)
    drops = BRSLItemNameSerializer(many=True)
    class Meta:
        model = Demon
        fields = ['id', 'index', 'name', 'desc', 'char', 'region_set', 'isDLC', 'vit', 'atk', 'dfn', 'slash', 'pierce', 'shock', 'tremor', 'warp', 'drops']
    def to_representation(self, instance):
        result = super(BRSLDemonSerializer, self).to_representation(instance)
        return OrderedDict((k, v) for k, v in result.items() 
                           if v not in [None, [], '', False, {}])
