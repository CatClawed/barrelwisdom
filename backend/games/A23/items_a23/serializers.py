from rest_framework import serializers
from collections import OrderedDict
from games.A23.items_a23.models import Item, Category, Book, Equip, Component, RecipeText, RecipeIdea, EffectData, EffectLines, Ingredient
from games.A23.regions_a23.models import GatherItem2, Chest2
from games.A23.traits_a23.models import Trait
from games.A23.effects_a23.models import Effect
from games.A23.misc_a23.serializers import A23BookNameSerializer, A23CharacterSerializer, A23ItemNameSerializer, A23MonsterNameSerializer, A23ShopSerializer
from games._helpers.serializer_helper import LegacyTranslatedField

class A23TraitSerializer(serializers.ModelSerializer):
    id = serializers.CharField(source='slug')
    name = LegacyTranslatedField(obj_prefix='trait', field_name='name')
    desc = LegacyTranslatedField(obj_prefix='trait', field_name='desc')
    class Meta:
        model = Trait
        fields = ['id', 'name', 'desc']
    
class A23ComponentSerializer(serializers.ModelSerializer):
    name = serializers.SerializerMethodField()
    class Meta:
        model = Component
        fields = ['code', 'name']
    def get_name(self,obj):
        return {
            language: value
            for language, value in (
                ('en', obj.com_en), ('ja', obj.com_ja), ('ko', obj.com_ko),
                ('sc', obj.com_sc), ('tc', obj.com_tc),
            )
            if value
        }
    def to_representation(self, instance):
        result = super(A23ComponentSerializer, self).to_representation(instance)
        return OrderedDict((k, v) for k, v in result.items() 
                           if v not in [None, [], '', False, {}])
        
class A23RecipeTextSerializer(serializers.ModelSerializer):
    text = serializers.SerializerMethodField()
    class Meta:
        model = RecipeText
        fields = ['text']
    def get_text(self,obj):
        return {
            language: getattr(obj, f'text_{language}')
            for language in ('en', 'ja', 'ko', 'sc', 'tc')
            if getattr(obj, f'text_{language}')
        }
    def to_representation(self, instance):
        result = super(A23RecipeTextSerializer, self).to_representation(instance)
        return OrderedDict((k, v) for k, v in result.items() 
                           if v not in [None, [], '', False, {}])

class A23LocationSerializer(serializers.ModelSerializer):
    id = serializers.CharField(source='node.climate.loc.parent.slug')
    name = serializers.SerializerMethodField()
    class Meta:
        model = GatherItem2
        fields = ['id', 'name']

    def get_name(self,obj):
        region = obj.node.climate.loc.parent
        return {
            language: getattr(region, f'reg_{language}')
            for language in ('en', 'ja', 'ko', 'sc', 'tc')
            if getattr(region, f'reg_{language}')
        }
        
class A23EquipSerializer(serializers.ModelSerializer):
    class Meta:
        model = Equip
        fields = ['hp', 'mp', 'atk', 'dfn', 'spd']
        
class A23CategorySerializer(serializers.ModelSerializer):
    name = serializers.SerializerMethodField()
    id = serializers.CharField(source='slug')
    class Meta:
        model = Category
        fields = ['id', 'name', 'icon']

    def get_name(self,obj):
        return {
            language: getattr(obj, f'cat_{language}')
            for language in ('en', 'ja', 'ko', 'sc', 'tc')
            if getattr(obj, f'cat_{language}')
        }

class A23IngredientSerializer(serializers.ModelSerializer):
    item = A23ItemNameSerializer(allow_null=True)
    cat = A23CategorySerializer(allow_null=True)
    class Meta:
        model = Ingredient
        fields =['quantity', 'cat', 'item']
    def to_representation(self, instance):
        result = super(A23IngredientSerializer, self).to_representation(instance)
        return OrderedDict((k, v) for k, v in result.items() 
                           if v is not None)
        
class A23IngredientItemSerializer(serializers.ModelSerializer):
    synth = A23ItemNameSerializer()
    class Meta:
        model = Ingredient
        fields =['synth']
        
class A23CategoryItemSerializer(serializers.ModelSerializer):
    name = serializers.SerializerMethodField()
    id = serializers.CharField(source='slug')
    in_cat = serializers.SerializerMethodField()
    used = serializers.SerializerMethodField()

    class Meta:
        model = Category
        fields = ['id', 'name', 'in_cat', 'used']

    def get_in_cat(self, obj):
        base_items = A23ItemNameSerializer(
            obj.item_set.all(), many=True, context=self.context
        ).data
        add_items = [
            {**entry, 'add': True}
            for entry in A23ItemNameSerializer(
                obj.add_categories.all(), many=True, context=self.context
            ).data
        ]
        return base_items + add_items

    def get_used(self, obj):
        synths = [ing.synth for ing in obj.ingredient_set.all() if ing.synth]
        return A23ItemNameSerializer(synths, many=True, context=self.context).data

    def get_name(self, obj):
        return {
            language: getattr(obj, f'cat_{language}')
            for language in ('en', 'ja', 'ko', 'sc', 'tc')
            if getattr(obj, f'cat_{language}')
        }
        
class A23IngredientNameSerializer(serializers.ModelSerializer):
    name = serializers.SerializerMethodField()
    class Meta:
        model = Ingredient
        fields =['name']
    def get_name(self,obj):
        if obj.item:
            return {
                language: getattr(obj.item, f'item_{language}').name
                for language in ('en', 'ja', 'ko', 'sc', 'tc')
                if getattr(obj.item, f'item_{language}', None)
                and getattr(obj.item, f'item_{language}').name
            }
        return {
            language: getattr(obj.cat, f'cat_{language}')
            for language in ('en', 'ja', 'ko', 'sc', 'tc')
            if getattr(obj.cat, f'cat_{language}')
        }

class A23ItemListSerializer(serializers.ModelSerializer):
    name = serializers.SerializerMethodField()
    id = serializers.CharField(source='slug')
    categories = A23CategorySerializer(many=True)
    add = A23CategorySerializer(many=True)
    ing = A23IngredientNameSerializer(many=True, source='ingredients')
    class Meta:
        model = Item
        fields = ['id', 'index', 'name', 'categories','add', 'kind', 'ing', 'isDLC']

    def get_name(self,obj):
        return {
            language: getattr(obj, f'item_{language}').name
            for language in ('en', 'ja', 'ko', 'sc', 'tc')
            if getattr(obj, f'item_{language}', None)
            and getattr(obj, f'item_{language}').name
        }
    def to_representation(self, instance):
        result = super(A23ItemListSerializer, self).to_representation(instance)
        return OrderedDict((k, v) for k, v in result.items() 
                           if v not in [None, [], '', False, {}])
        
class A23EffectNameSerializer(serializers.ModelSerializer):
    id = serializers.CharField(source='slug')
    name = LegacyTranslatedField(obj_prefix='eff', field_name='name')
    desc = LegacyTranslatedField(obj_prefix='eff', field_name='desc')
    class Meta:
        model = Effect
        fields = ['id', 'name', 'desc']

class A23EffectDataSerializer(serializers.ModelSerializer):
    effect = A23EffectNameSerializer(allow_null=True)
    component = A23ComponentSerializer(allow_null=True)
    class Meta:
        model = EffectData
        fields = ['effect', 'component', 'num']
    def to_representation(self, instance):
        result = super(A23EffectDataSerializer, self).to_representation(instance)
        return OrderedDict((k, v) for k, v in result.items() 
                           if v not in [None, [], '', False, {}])
        
class A23EffectLinesSerializer(serializers.ModelSerializer):
    data = A23EffectDataSerializer(many=True, source='effectdata_set')
    class Meta:
        model = EffectLines
        fields = ['elem', 'order', 'maxlv', 'restrict', 'data']
    def to_representation(self, instance):
        result = super(A23EffectLinesSerializer, self).to_representation(instance)
        return OrderedDict((k, v) for k, v in result.items() 
                           if v not in [None, [], '', {}])

class A23ChestSerializer(serializers.ModelSerializer):
    region = serializers.SerializerMethodField()
    subregion = serializers.SerializerMethodField()
    class Meta:
        model = Chest2
        fields = ['region', 'subregion']
    def get_region(self,obj):
        region = obj.loc.parent
        return {
            language: getattr(region, f'reg_{language}')
            for language in ('en', 'ja', 'ko', 'sc', 'tc')
            if getattr(region, f'reg_{language}')
        }
    def get_subregion(self,obj):
        region = obj.loc
        return {
            language: getattr(region, f'reg_{language}')
            for language in ('en', 'ja', 'ko', 'sc', 'tc')
            if getattr(region, f'reg_{language}')
        }
           
class A23ItemSerializer(serializers.ModelSerializer):
    id = serializers.CharField(source='slug')
    name = LegacyTranslatedField(obj_prefix='item', field_name='name')
    categories = A23CategorySerializer(many=True)
    add = A23CategorySerializer(many=True)
    locations = A23LocationSerializer(many=True, source='gatheritem2_set')
    desc1 = LegacyTranslatedField(obj_prefix='item', field_name='desc1')
    desc2 = LegacyTranslatedField(obj_prefix='item', field_name='desc2')
    desc3 = LegacyTranslatedField(obj_prefix='item', field_name='desc3')
    desc4 = LegacyTranslatedField(obj_prefix='item', field_name='desc4')
    char = A23CharacterSerializer(allow_null=True)
    char1 = A23CharacterSerializer(allow_null=True)
    char2 = A23CharacterSerializer(allow_null=True)
    char3 = A23CharacterSerializer(allow_null=True)
    char4 = A23CharacterSerializer(allow_null=True)
    chars = A23CharacterSerializer(
        source='characterequip.chars', many=True, allow_null=True
    )
    equip = A23EquipSerializer(allow_null=True)
    book = A23BookNameSerializer(source='book_set', many=True)
    monsters = A23MonsterNameSerializer(source='monster_set', many=True)
    components = A23ComponentSerializer(many=True)
    traits = A23TraitSerializer(many=True)
    ideas = A23RecipeTextSerializer(many=True, source="recipetext_set")
    ingredient = A23IngredientSerializer(many=True, source='ingredients')
    effects = A23EffectLinesSerializer(many=True, source='effectlines_set')
    shop = A23ShopSerializer(allow_null=True)
    chest = A23ChestSerializer(many=True, source="chest2_set")
    seed = A23ItemNameSerializer(source="from_seed", allow_null=True)
    class Meta:
        model = Item
        fields = ['id', 'index', 'name', 'kind', 'level','price','shop','chest','isDLC',
                  'wt','range','quantity','uses','ingredient',
                  'categories', 'add', 'locations', 'chars','equip','effects',
                  'book','monsters','components','traits','ideas','seed',
                  'desc1', 'desc2', 'desc3', 'desc4',
                  'char1', 'char2', 'char3', 'char4', 'char']

    def to_representation(self, instance):
        result = super(A23ItemSerializer, self).to_representation(instance)
        res = []
        for r in result.get('locations', []):
            if r not in res:
                res.append(r)
        result['locations'] = res
        return OrderedDict((k, v) for k, v in result.items() 
                           if v not in [None, [], '', False, {}])

class A23BookSerializer(serializers.ModelSerializer):
    id = serializers.CharField(source='slug')
    name = serializers.SerializerMethodField()
    items = A23ItemNameSerializer(many=True)
    shop = A23ShopSerializer(allow_null=True)
    chest = A23ChestSerializer(many=True, source="chest2_set")
    class Meta:
        model = Book
        fields = ['id', 'index', 'name', 'items', 'note', 'shop', 'chest', 'isDLC']

    def get_name(self,obj):
        return {
            language: value
            for language, value in (
                ('en', obj.book_en), ('ja', obj.book_ja), ('ko', obj.book_ko),
                ('sc', obj.book_sc), ('tc', obj.book_tc),
            )
            if value
        }
    def to_representation(self, instance):
        result = super(A23BookSerializer, self).to_representation(instance)
        return OrderedDict((k, v) for k, v in result.items() 
                           if v not in [None, [], '', False, {}])
        
class A23BookSimpleSerializer(serializers.ModelSerializer):
    id = serializers.CharField(source='slug')
    name = serializers.SerializerMethodField()
    shop = A23ShopSerializer(allow_null=True)
    chest = A23ChestSerializer(many=True, source="chest2_set")
    class Meta:
        model = Book
        fields = ['id', 'index', 'name', 'note', 'shop', 'chest']

    def get_name(self,obj):
        return {
            language: value
            for language, value in (
                ('en', obj.book_en), ('ja', obj.book_ja), ('ko', obj.book_ko),
                ('sc', obj.book_sc), ('tc', obj.book_tc),
            )
            if value
        }
    def to_representation(self, instance):
        result = super(A23BookSimpleSerializer, self).to_representation(instance)
        return OrderedDict((k, v) for k, v in result.items() 
                           if v not in [None, [], '', False, {}])

class A23ItemRecipeSerializer(serializers.ModelSerializer):
    id = serializers.CharField(source='slug')
    name = serializers.SerializerMethodField()
    ideas = A23RecipeTextSerializer(many=True, source="recipetext_set")
    book = A23BookSimpleSerializer(source='book_set', many=True)
    class Meta:
        model = Item
        fields = ['id', 'name', 'ideas', 'book', 'index']
    def get_name(self,obj):
        return {
            language: getattr(obj, f'item_{language}').name
            for language in ('en', 'ja', 'ko', 'sc', 'tc')
            if getattr(obj, f'item_{language}', None)
            and getattr(obj, f'item_{language}').name
        }
        
class A23RecipeIdeaSerializer(serializers.ModelSerializer):
    id = serializers.IntegerField(source='pk', read_only=True)
    char = A23CharacterSerializer()
    item = A23ItemRecipeSerializer()
    class Meta:
        model = RecipeIdea
        fields = ['id', 'row', 'col', 'hor', 'ver', 'char', 'item']
        
class A23SeedSerializer(serializers.ModelSerializer):
    name = serializers.SerializerMethodField()
    id = serializers.CharField(source='slug')
    items = A23ItemNameSerializer(source='seedset', many=True)
    class Meta:
        model = Item
        fields = ['name', 'id', 'index', 'items']
        
    def get_name(self,obj):
        return {
            language: getattr(obj, f'item_{language}').name
            for language in ('en', 'ja', 'ko', 'sc', 'tc')
            if getattr(obj, f'item_{language}', None)
            and getattr(obj, f'item_{language}').name
        }