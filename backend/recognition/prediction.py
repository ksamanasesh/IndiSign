import tensorflow as tf 
import numpy as np
import cv2
from django.conf import settings

MODEL_PATH = settings.BASE_DIR/'ml_models'/'ISL_Final_Model.keras'
LABELS_PATH = settings.BASE_DIR/'ml_models'/'class_labels.npy'

model = tf.keras.models.load_model(MODEL_PATH, compile = False)
class_labels = np.load(LABELS_PATH)

def image_resizer(image, target= 224):
    h, w = image.shape[:2]

    scale = min(target/h, target/w)

    new_h = max(1, int(h * scale))
    new_w = max(1, int(w * scale))

    resized_img = cv2.resize(image, (new_w, new_h))

    padded = np.zeros(
        (target, target, 3),
        dtype= np.uint8
    )

    x_offset = (target - new_w) // 2
    y_offset = (target - new_h) // 2

    padded[
        y_offset : y_offset + new_h,
        x_offset : x_offset + new_w
    ] = resized_img

    return padded

def preprocess(uploaded_img):
    image_bytes = uploaded_img.read()

    image_arr = np.frombuffer(
        image_bytes, dtype= np.uint8
    )

    image = cv2.imdecode(
        image_arr, cv2.IMREAD_COLOR 
    )

    if image is None:
        raise ValueError("Invalid Image File. . . .")

    image = image_resizer(image)

    image = cv2.cvtColor(image, cv2.COLOR_BGR2RGB)
    image = image.astype(np.float32) / 255.0
    image = np.expand_dims(image, axis= 0)

    return image

def predict_sign(uploaded_img):

    image = preprocess(uploaded_img)

    predicted = model.predict(image, verbose=0)
    predicted_ind = np.argmax(predicted[0])
    predicted_label = class_labels[predicted_ind]
    confidence = float(predicted[0][predicted_ind]) * 100

    return {
        "Prediction Sign" : str(predicted_label),
        "Confidence Level": round(confidence, 2)
    }