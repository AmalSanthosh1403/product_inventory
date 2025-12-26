from rest_framework import serializers
from .models import Product

class ProductSerializer(serializers.ModelSerializer):

    def validate(self, attrs):
        if attrs.get("price") and attrs.get("price") < 0:
            raise serializers.ValidationError("Price cannot be negative.")
            
        if attrs.get("stock") and attrs.get("stock") < 0:
            raise serializers.ValidationError("Stock cannot be negative.")
        return attrs

    class Meta:
        model = Product
        fields = "__all__"
