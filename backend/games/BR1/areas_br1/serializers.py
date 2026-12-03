from rest_framework import serializers
from games.BR1.areas_br1.models import Area

class BR1AreaSerializer(serializers.ModelSerializer):
    name = serializers.SerializerMethodField()

    class Meta:
        model = Area
        fields = ['name']

    def get_name(self, obj):
        return {'en': obj.name} if obj.name else {}