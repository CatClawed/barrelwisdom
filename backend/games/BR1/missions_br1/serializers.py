from games.BR1.missions_br1.models import Mission
from collections import OrderedDict
from rest_framework import serializers

class BR1Missionerializer(serializers.ModelSerializer):
    id = serializers.CharField(source='slug')
    name = serializers.SerializerMethodField()
    character = serializers.SerializerMethodField()
    reward = serializers.SerializerMethodField()
    kind = serializers.SerializerMethodField()
    details = serializers.SerializerMethodField()
    location = serializers.SerializerMethodField()

    class Meta:
        model = Mission
        fields = ['id', 'name', 'character', 'points', 'reward', 'kind', 'details', 'chapter', 'location']

    def get_name(self, obj):
        return {'en': obj.name} if obj.name else {}

    def get_character(self, obj):
        return {'en': obj.character} if obj.character else {}

    def get_reward(self, obj):
        return {'en': obj.reward} if obj.reward else {}

    def get_kind(self, obj):
        return {'en': obj.kind} if obj.kind else {}

    def get_details(self, obj):
        return {'en': obj.details} if obj.details else {}

    def get_location(self, obj):
        return {'en': obj.location} if obj.location else {}
    def to_representation(self, instance):
        result = super(BR1Missionerializer, self).to_representation(instance)
        return OrderedDict((k, v) for k, v in result.items() 
                           if v not in [None, [], '', {}])