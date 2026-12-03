from rest_framework import serializers
from games.BRSL.regions_brsl.models import Region, Area, DemonArea
from collections import OrderedDict
from games.BRSL.items_brsl.serializers import BRSLItemNameSerializer, BRSLDemonNameSerializer

class BRSLDemonAreaSerializer(serializers.ModelSerializer):
    demon = BRSLDemonNameSerializer()
    class Meta:
        model = DemonArea
        fields = ['demon','once']
    def to_representation(self, instance):
        result = super(BRSLDemonAreaSerializer, self).to_representation(instance)
        return OrderedDict((k, v) for k, v in result.items() 
                           if v not in [False])
        
class BRSLAreaSerializer(serializers.ModelSerializer):
    id = serializers.CharField(source='slug', allow_null=True)
    name = serializers.SerializerMethodField()
    items = BRSLItemNameSerializer(many=True)
    demons = BRSLDemonAreaSerializer(many=True)
    class Meta:
        model = Area
        fields = ['id', 'name', 'map', 'items', 'demons']
    def to_representation(self, instance):
        result = super(BRSLAreaSerializer, self).to_representation(instance)
        return OrderedDict((k, v) for k, v in result.items() 
                           if v not in [None, [], '', False, {}])
    def get_name(self,obj):
        if obj.name is None:
            return {}
        return {
            language: getattr(obj.name, f'name_{language}')
            for language in ('en', 'ja', 'sc', 'tc')
            if getattr(obj.name, f'name_{language}')
        }
        
class BRSLRegionSerializer(serializers.ModelSerializer):
    id = serializers.CharField(source='slug')
    name = serializers.SerializerMethodField()
    areas = BRSLAreaSerializer(many=True)
    class Meta:
        model = Region
        fields = ['id', 'name', 'areas']
    def to_representation(self, instance):
        result = super(BRSLRegionSerializer, self).to_representation(instance)
        return OrderedDict((k, v) for k, v in result.items() 
                           if v not in [None, [], '', False, {}])
    def get_name(self,obj):
        return {
            language: getattr(obj.name, f'name_{language}')
            for language in ('en', 'ja', 'sc', 'tc')
            if getattr(obj.name, f'name_{language}')
        }