from rest_framework import serializers
from games.A23.regions_a23.models import Region2, Climate2, GatherItem2, GatherNode2, Chest2
from collections import OrderedDict
from games.A23.misc_a23.serializers import A23MonsterNameSerializer, A23BookNameSerializer, A23ItemNameSerializer

class A23GatherItemSerializer(serializers.ModelSerializer):
    id = serializers.CharField(source='item.slug')
    name = serializers.SerializerMethodField()
    class Meta:
        model = GatherItem2
        fields = ['rank', 'priority', 'id', 'name']
    def get_name(self,obj):
        return {
            language: getattr(obj.item, f'item_{language}').name
            for language in ('en', 'ja', 'ko', 'sc', 'tc')
            if getattr(obj.item, f'item_{language}', None)
            and getattr(obj.item, f'item_{language}').name
        }
        
class A23GatherItemSimpleSerializer(serializers.ModelSerializer):
    id = serializers.CharField(source='item.slug')
    name = serializers.SerializerMethodField()
    class Meta:
        model = GatherItem2
        fields = ['id', 'name']
    def get_name(self,obj):
        return {
            language: getattr(obj.item, f'item_{language}').name
            for language in ('en', 'ja', 'ko', 'sc', 'tc')
            if getattr(obj.item, f'item_{language}', None)
            and getattr(obj.item, f'item_{language}').name
        }

class A23GatherNodeSerializer(serializers.ModelSerializer):
    items = A23GatherItemSerializer(many=True, source='gatheritem2_set')
    class Meta:
        model = GatherNode2
        fields = ['kind', 'tool', 'items']

class A23ClimateSerializer(serializers.ModelSerializer):
    nodes = serializers.SerializerMethodField()
    mons = A23MonsterNameSerializer(many=True)
    class Meta:
        model = Climate2
        fields = ['map', 'weather', 'nodes', 'mons']

    def get_nodes(self, obj):
        nodes = obj.gathernode2_set.all()
        if (
            self.context.get('exclude_childhood_dreamland_major_nodes')
            and obj.loc.reg_en.strip().casefold() == 'childhood dreamland'
        ):
            nodes = nodes.filter(major=False)
        return A23GatherNodeSerializer(nodes, many=True, context=self.context).data

    def to_representation(self, instance):
        result = super(A23ClimateSerializer, self).to_representation(instance)
        return OrderedDict((k, v) for k, v in result.items() 
                           if v not in [None, [], '', {}])
        
class A23ChestSerializer(serializers.ModelSerializer):
    item = A23ItemNameSerializer(allow_null=True)
    book = A23BookNameSerializer(allow_null=True)
    class Meta:
        model = Chest2
        fields = ['item', 'book']
    def to_representation(self, instance):
        result = super(A23ChestSerializer, self).to_representation(instance)
        return OrderedDict((k, v) for k, v in result.items() 
                           if v not in [None, [], '', {}])
        
class A23SubRegionSerializer(serializers.ModelSerializer):
    id = serializers.CharField(source='slug')
    name = serializers.SerializerMethodField()
    climate = A23ClimateSerializer(many=True, source='climate2_set')
    chests = A23ChestSerializer(many=True, source="chest2_set")
    class Meta:
        model = Region2
        fields = ['id', 'name', 'climate', 'chests']
    def get_name(self,obj):
        return {
            language: getattr(obj, f'reg_{language}')
            for language in ('en', 'ja', 'ko', 'sc', 'tc')
            if getattr(obj, f'reg_{language}')
        }
    def to_representation(self, instance):
        result = super(A23SubRegionSerializer, self).to_representation(instance)
        return OrderedDict((k, v) for k, v in result.items() 
                           if v not in [None, [], '', {}])
        
class A23RegionSerializer(serializers.ModelSerializer):
    id = serializers.CharField(source='slug')
    name = serializers.SerializerMethodField()
    areas = A23SubRegionSerializer(source='child', many=True)
    chests = A23ChestSerializer(many=True, source='chest2_set')
    class Meta:
        model = Region2
        fields = ['id', 'name', 'areas', 'chests']
    def get_name(self,obj):
        return {
            language: getattr(obj, f'reg_{language}')
            for language in ('en', 'ja', 'ko', 'sc', 'tc')
            if getattr(obj, f'reg_{language}')
        }
        
class A23MajorGatheringSerializer(serializers.ModelSerializer):
    items = A23GatherItemSimpleSerializer(many=True, source='gatheritem2_set')
    region = serializers.SerializerMethodField()
    area = serializers.SerializerMethodField()
    weather = serializers.CharField(source='climate.weather')
    class Meta:
        model = GatherNode2
        fields = ['region', 'area', 'items', 'weather']
        
    def get_region(self,obj):
        region = obj.climate.loc.parent
        return {
            'id': region.slug,
            'name': {
                language: getattr(region, f'reg_{language}')
                for language in ('en', 'ja', 'ko', 'sc', 'tc')
                if getattr(region, f'reg_{language}')
            },
        }
    def get_area(self,obj):
        region = obj.climate.loc
        return {
            'id': region.slug,
            'name': {
                language: getattr(region, f'reg_{language}')
                for language in ('en', 'ja', 'ko', 'sc', 'tc')
                if getattr(region, f'reg_{language}')
            },
        }
        
class A23MajorGatherSerializer(serializers.Serializer):
    fish = serializers.SerializerMethodField()
    shot = serializers.SerializerMethodField()
    hammer = serializers.SerializerMethodField()
    pickaxe = serializers.SerializerMethodField()
    net = serializers.SerializerMethodField()
    sickle = serializers.SerializerMethodField()
        
    def get_fish(self,obj):
        return A23MajorGatheringSerializer(obj.filter(tool='FISH'), many=True, context=self.context).data
    def get_shot(self,obj):
        return A23MajorGatheringSerializer(obj.filter(tool='SHOT'), many=True, context=self.context).data
    def get_hammer(self,obj):
        return A23MajorGatheringSerializer(obj.filter(tool='HAMMER'), many=True, context=self.context).data
    def get_pickaxe(self,obj):
        return A23MajorGatheringSerializer(obj.filter(tool='PICKAXE'), many=True, context=self.context).data
    def get_net(self,obj):
        return A23MajorGatheringSerializer(obj.filter(tool='NET'), many=True, context=self.context).data
    def get_sickle(self,obj):
        return A23MajorGatheringSerializer(obj.filter(tool='SICKLE'), many=True, context=self.context).data