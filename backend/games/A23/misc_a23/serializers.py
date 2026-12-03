from rest_framework import serializers
from games.A23.misc_a23.models import Character, Shop
from games.A23.monsters_a23.models import Monster
from collections import OrderedDict
from games.A23.items_a23.models import Item, Book
from games._helpers.serializer_helper import LegacyTranslatedField

class A23CharacterSerializer(serializers.ModelSerializer):
    id = serializers.CharField(source='slug')
    name = serializers.SerializerMethodField()

    class Meta:
        model = Character
        fields = ['id', 'name']

    def get_name(self, obj):
        return {
            language: value
            for language, value in (
                ('en', obj.char_en), ('ja', obj.char_ja), ('ko', obj.char_ko),
                ('sc', obj.char_sc), ('tc', obj.char_tc),
            )
            if value
        }
        
class A23ShopSerializer(serializers.ModelSerializer):
    id = serializers.CharField(source='slug')
    name = serializers.SerializerMethodField()
    class Meta:
        model = Shop
        fields = ['id', 'name']
    def get_name(self,obj):
        return {
            language: value
            for language, value in (
                ('en', obj.shop_en), ('ja', obj.shop_ja), ('ko', obj.shop_ko),
                ('sc', obj.shop_sc), ('tc', obj.shop_tc),
            )
            if value
        }
        
class A23MonsterNameSerializer(serializers.ModelSerializer):
    id = serializers.CharField(source='slug')
    name = LegacyTranslatedField(obj_prefix='mon', field_name='name')
    class Meta:
        model = Monster
        fields = ['id', 'name']
        
class A23ItemNameSerializer(serializers.ModelSerializer):
    id = serializers.CharField(source='slug')
    name = LegacyTranslatedField(obj_prefix='item', field_name='name')
    class Meta:
        model = Item
        fields = ['id', 'name', 'isDLC']
    def to_representation(self, instance):
        result = super(A23ItemNameSerializer, self).to_representation(instance)
        return OrderedDict((k, v) for k, v in result.items() 
                           if v not in [None, [], '', {}])
        
class A23BookNameSerializer(serializers.ModelSerializer):
    id = serializers.CharField(source='slug')
    name = serializers.SerializerMethodField()
    class Meta:
        model = Book
        fields = ['id', 'name']
    def to_representation(self, instance):
        result = super(A23BookNameSerializer, self).to_representation(instance)
        return OrderedDict((k, v) for k, v in result.items() 
                           if v not in [None, [], '', {}])
    def get_name(self,obj):
        return {
            language: value
            for language, value in (
                ('en', obj.book_en), ('ja', obj.book_ja), ('ko', obj.book_ko),
                ('sc', obj.book_sc), ('tc', obj.book_tc),
            )
            if value
        }