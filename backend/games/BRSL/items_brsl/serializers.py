from rest_framework import serializers
from games.BRSL.items_brsl.models import EffLine, EffData, Ingredient, Item, Effect, SkillLine, Unit, Category, UsableItem, LineName
from games.BRSL.regions_brsl.models import Region, Area
from games.BRSL.demons_brsl.models import Demon
from collections import OrderedDict
from games._helpers.serializer_helper import LegacyTranslatedField

class BRSLRegionNameSerializer(serializers.ModelSerializer):
    id = serializers.CharField(source='slug')
    name = serializers.SerializerMethodField()
    class Meta:
        model = Region
        fields = ['id', 'name']
    def get_name(self,obj):
        return {
            language: getattr(obj.name, f'name_{language}')
            for language in ('en', 'ja', 'sc', 'tc')
            if getattr(obj.name, f'name_{language}')
        }

class BRSLAreaParentSerializer(serializers.ModelSerializer):
    id = serializers.SerializerMethodField()
    name = serializers.SerializerMethodField()
    class Meta:
        model = Area
        fields = ['id', 'name']
    def get_id(self,obj):
        return Region.objects.filter(areas__slug=obj.slug).first().slug
    def get_name(self,obj):
        region = Region.objects.filter(areas__slug=obj.slug).first()
        return {
            language: getattr(region.name, f'name_{language}')
            for language in ('en', 'ja', 'sc', 'tc')
            if getattr(region.name, f'name_{language}')
        }
        
class BRSLEffectSerializer(serializers.ModelSerializer):
    id = serializers.CharField(source='slug')
    name = LegacyTranslatedField(obj_prefix='eff', field_name='name')
    desc = LegacyTranslatedField(obj_prefix='eff', field_name='desc')
    class Meta:
        model = Effect
        fields = ['id', 'name', 'desc', 'attTag0','actTag0','min_1_0','max_1_0','min_2_0','max_2_0','actTag1','min_1_1','max_1_1']
    def to_representation(self, instance):
        result = super(BRSLEffectSerializer, self).to_representation(instance)
        return OrderedDict((k, v) for k, v in result.items() 
                           if v not in [None, [], '', False, {}])
        
class BRSLUnitSerializer(serializers.ModelSerializer):
    id = serializers.CharField(source='slug')
    name = LegacyTranslatedField(obj_prefix='unit', field_name='name')
    desc = LegacyTranslatedField(obj_prefix='unit', field_name='desc')
    class Meta:
        model = Unit
        fields = ['id', 'index', 'name', 'desc', 'char1','char2','char3','char4']
        
class BRSLCategorySerializer(serializers.ModelSerializer):
    id = serializers.CharField(source='slug')
    name = serializers.SerializerMethodField()
    class Meta:
        model = Category
        fields = ['id', 'name']
    def get_name(self,obj):
        return {
            language: getattr(obj, f'cat_{language}')
            for language in ('en', 'ja', 'sc', 'tc')
            if getattr(obj, f'cat_{language}')
        }

class BRSLItemNameSerializer(serializers.ModelSerializer):
    id = serializers.CharField(source='slug')
    name = LegacyTranslatedField(obj_prefix='item', field_name='name')
    class Meta:
        model = Item
        fields = ['id', 'name']

class BRSLLineNameSerializer(serializers.ModelSerializer):
    id = serializers.CharField(source='slug')
    name = serializers.SerializerMethodField()

    class Meta:
        model = LineName
        fields = ['id', 'name']

    def get_name(self, obj):
        return {
            language: getattr(obj, f'line_{language}')
            for language in ('en', 'ja', 'sc', 'tc')
            if getattr(obj, f'line_{language}')
        }
        
class BRSLEffectDataSerializer(serializers.ModelSerializer):
    effect = BRSLEffectSerializer()
    class Meta:
        model = EffData
        fields = ['effect', 'number']
        
class BRSLEffectLineSerializer(serializers.ModelSerializer):
    effectdata = BRSLEffectDataSerializer(many=True)
    line = BRSLLineNameSerializer(source='linename')
    class Meta:
        model = EffLine
        fields = ['line', 'effectdata']
class BRSLSkillLineSerializer(serializers.ModelSerializer):
    effect1 = BRSLEffectSerializer()
    effect2 = BRSLEffectSerializer()
    effect3 = BRSLEffectSerializer()
    line = BRSLLineNameSerializer(source='linename')
    class Meta:
        model = SkillLine
        fields = ['effect1','effect2','effect3','line']
class BRSLIngredientSerializer(serializers.ModelSerializer):
    item = BRSLItemNameSerializer()
    category = BRSLCategorySerializer()
    class Meta:
        model = Ingredient
        fields = ['num', 'item', 'category']
    def to_representation(self, instance):
        result = super(BRSLIngredientSerializer, self).to_representation(instance)
        return OrderedDict((k, v) for k, v in result.items() 
                           if v not in [None, [], '', False, {}])
        
class BRSLDemonNameSerializer(serializers.ModelSerializer):
    id = serializers.CharField(source='slug')
    name = LegacyTranslatedField(obj_prefix='demon', field_name='name')
    class Meta:
        model = Demon
        fields = ['id', 'name']
        
class BRSLItemSerializer(serializers.ModelSerializer):
    id = serializers.CharField(source='slug')
    name = LegacyTranslatedField(obj_prefix='item', field_name='name')
    desc = LegacyTranslatedField(obj_prefix='item', field_name='desc')
    region_set = BRSLRegionNameSerializer(many=True)
    category = BRSLCategorySerializer(many=True)
    effline_set = BRSLEffectLineSerializer(many=True)
    skillline_set = BRSLSkillLineSerializer(many=True)
    ingredient_set = BRSLIngredientSerializer(many=True)
    demon_set = BRSLDemonNameSerializer(many=True)
    class Meta:
        model = Item
        fields = ['id', 'index', 'name', 'desc', 'note', 'itemtype', 'char', 'isDLC', 'region_set', 'category','ingredient_set','effline_set','skillline_set', 'demon_set']

    def to_representation(self, instance):
        result = super(BRSLItemSerializer, self).to_representation(instance)
        return OrderedDict((k, v) for k, v in result.items() 
                           if v not in [None, [], '', False, {}])
        
class BRSLSimpleItemSerializer(serializers.ModelSerializer):
    id = serializers.CharField(source='slug')
    name = LegacyTranslatedField(obj_prefix='item', field_name='name')
    category = BRSLCategorySerializer(many=True)
    class Meta:
        model = Item
        fields = ['id', 'index', 'name', 'itemtype', 'isDLC','category']
    def to_representation(self, instance):
        result = super(BRSLSimpleItemSerializer, self).to_representation(instance)
        return OrderedDict((k, v) for k, v in result.items() 
                           if v not in [None, [], '', False, {}])