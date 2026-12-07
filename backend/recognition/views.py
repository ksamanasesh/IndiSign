from django.shortcuts import render
from rest_framework.decorators import api_view
from rest_framework.response import Response
from rest_framework import status
from .prediction import predict_sign

@api_view(['POST'])
def predict(request):
    uploaded_img = request.FILES.get('image')

    if not uploaded_img:
        return Response(
            {'error' : 'No Image Uploaded'},
            status = status.HTTP_400_BAD_REQUEST
        )

    try:
        result = predict_sign(uploaded_img)

        return Response(
            result,
            status= status.HTTP_200_OK
        )
    except ValueError as e:
        return Response(
            {'error' : str(e),},\
            status= status.HTTP_400_BAD_REQUEST
        )
